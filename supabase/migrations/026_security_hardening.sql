-- Durcissement RLS : empêche un utilisateur connecté de s'auto-promouvoir
-- (role admin, compte pro validé) ou de modifier ses commandes (statut, paiement).
-- Les écritures légitimes passent par le service role ou un admin.

-- ---------------------------------------------------------------------------
-- Appelant privilégié : service role, SQL editor (postgres) ou admin
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_privileged_writer ()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT current_user NOT IN ('authenticated', 'anon') OR public.is_admin();
$$;

-- ---------------------------------------------------------------------------
-- Profiles : role, client_kind et email non modifiables par l'utilisateur
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.profiles_guard_sensitive_columns ()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF public.is_privileged_writer() THEN
    RETURN NEW;
  END IF;

  IF NEW.role IS DISTINCT FROM OLD.role
    OR NEW.client_kind IS DISTINCT FROM OLD.client_kind
    OR NEW.email IS DISTINCT FROM OLD.email
    OR NEW.id IS DISTINCT FROM OLD.id THEN
    RAISE EXCEPTION 'Modification non autorisée de champs protégés du profil'
      USING ERRCODE = '42501';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles_guard_sensitive_columns ON public.profiles;
CREATE TRIGGER profiles_guard_sensitive_columns
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.profiles_guard_sensitive_columns ();

-- ---------------------------------------------------------------------------
-- Comptes pro : statut de validation, paiement et abonnement réservés à l'admin
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.comptes_pro_guard_sensitive_columns ()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF public.is_privileged_writer() THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.status := 'pending';
    NEW.payment_mode := NULL;
    NEW.subscription_active := false;
    NEW.subscription_montant_ht := 35.00;
    NEW.reviewed_by := NULL;
    NEW.reviewed_at := NULL;
    NEW.review_notes := NULL;
    NEW.stripe_customer_id := NULL;
    NEW.stripe_subscription_id := NULL;
    NEW.subscription_status := NULL;
    NEW.subscription_current_period_end := NULL;
    RETURN NEW;
  END IF;

  IF NEW.status IS DISTINCT FROM OLD.status
    OR NEW.payment_mode IS DISTINCT FROM OLD.payment_mode
    OR NEW.subscription_active IS DISTINCT FROM OLD.subscription_active
    OR NEW.subscription_montant_ht IS DISTINCT FROM OLD.subscription_montant_ht
    OR NEW.reviewed_by IS DISTINCT FROM OLD.reviewed_by
    OR NEW.reviewed_at IS DISTINCT FROM OLD.reviewed_at
    OR NEW.review_notes IS DISTINCT FROM OLD.review_notes
    OR NEW.stripe_customer_id IS DISTINCT FROM OLD.stripe_customer_id
    OR NEW.stripe_subscription_id IS DISTINCT FROM OLD.stripe_subscription_id
    OR NEW.subscription_status IS DISTINCT FROM OLD.subscription_status
    OR NEW.subscription_current_period_end IS DISTINCT FROM OLD.subscription_current_period_end
    OR NEW.profile_id IS DISTINCT FROM OLD.profile_id THEN
    RAISE EXCEPTION 'Modification non autorisée de champs protégés du compte pro'
      USING ERRCODE = '42501';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS comptes_pro_guard_sensitive_columns ON public.comptes_pro;
CREATE TRIGGER comptes_pro_guard_sensitive_columns
  BEFORE INSERT OR UPDATE ON public.comptes_pro
  FOR EACH ROW
  EXECUTE FUNCTION public.comptes_pro_guard_sensitive_columns ();

-- ---------------------------------------------------------------------------
-- Commandes : lecture seule pour le client (créées / mises à jour côté serveur)
-- ---------------------------------------------------------------------------
DROP POLICY IF EXISTS "commandes_insert_proprio" ON public.commandes;
DROP POLICY IF EXISTS "commandes_update_proprio" ON public.commandes;

-- ---------------------------------------------------------------------------
-- Compteur de numéros d'intervention : accès uniquement via la fonction
-- SECURITY DEFINER generate_intervention_numero()
-- ---------------------------------------------------------------------------
ALTER TABLE public.intervention_numero_counters ENABLE ROW LEVEL SECURITY;
