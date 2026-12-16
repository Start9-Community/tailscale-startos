import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.106.6:0',
  releaseNotes: {
    en_US:
      'Updated Tailscale to 1.106.6. Fixes Tailscale reporting a connectivity error on IPv4-only networks. Full notes: https://tailscale.com/changelog',
    es_ES:
      'Actualiza Tailscale a 1.106.6. Corrige que Tailscale informara de un error de conectividad en redes solo IPv4. Notas completas: https://tailscale.com/changelog',
    de_DE:
      'Aktualisiert Tailscale auf 1.106.6. Behebt, dass Tailscale in reinen IPv4-Netzwerken einen Verbindungsfehler meldete. Vollständige Hinweise: https://tailscale.com/changelog',
    pl_PL:
      'Aktualizuje Tailscale do 1.106.6. Naprawia zgłaszanie przez Tailscale błędu łączności w sieciach tylko z IPv4. Pełne informacje: https://tailscale.com/changelog',
    fr_FR:
      'Met à jour Tailscale vers 1.106.6. Corrige le signalement par Tailscale d’une erreur de connectivité sur les réseaux uniquement IPv4. Notes complètes : https://tailscale.com/changelog',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
