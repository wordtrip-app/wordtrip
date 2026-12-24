/** What the 📋 Roteiro (/mapa) should show when a link opens it, in the link's `state`. */
export interface RoteiroTarget {
  /** A city to show, by phase id: its leg and its stop start open. */
  city?: string
  /** A postcard just won, by its city's phase id: the 📮 section starts open at it. */
  postcard?: string
  /** A stamp (or magnet) just won, by its pack's id: its section starts open. */
  stamp?: string
}
