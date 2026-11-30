let orderWidgetModule: ReturnType<typeof importOrderWidget> | null = null

function importOrderWidget() {
  return import("@/components/order-widget").then((m) => m.OrderWidget)
}

/** Chunk du tunnel de commande : chargé à l’ouverture ou à l’intention (survol / focus d’un CTA). */
export function loadOrderWidget() {
  orderWidgetModule ??= importOrderWidget()
  return orderWidgetModule
}

export function preloadOrderWidget() {
  void loadOrderWidget()
}
