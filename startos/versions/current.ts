import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.106.5:0',
  releaseNotes: {
    en_US:
      'Updated Tailscale to 1.106.5. Fixes a node routing traffic as a connector without enforcing Tailnet Lock signing checks, and moves the image to Alpine 3.24, which patches several CVEs in the base system. Full notes: https://tailscale.com/changelog',
    es_ES:
      'Actualiza Tailscale a 1.106.5. Corrige que un nodo enrutara tráfico como conector sin aplicar las comprobaciones de firma de Tailnet Lock, y pasa la imagen a Alpine 3.24, que corrige varias CVE del sistema base. Notas completas: https://tailscale.com/changelog',
    de_DE:
      'Aktualisiert Tailscale auf 1.106.5. Behebt, dass ein Knoten als Connector Verkehr weiterleiten konnte, ohne die Signaturprüfungen von Tailnet Lock durchzusetzen, und stellt das Image auf Alpine 3.24 um, das mehrere CVEs im Basissystem behebt. Vollständige Hinweise: https://tailscale.com/changelog',
    pl_PL:
      'Aktualizuje Tailscale do 1.106.5. Naprawia przypadek, w którym węzeł mógł kierować ruch jako konektor bez wymuszania kontroli podpisów Tailnet Lock, oraz przenosi obraz na Alpine 3.24, co łata kilka CVE w systemie bazowym. Pełne informacje: https://tailscale.com/changelog',
    fr_FR:
      'Met à jour Tailscale vers 1.106.5. Corrige un nœud qui pouvait router du trafic en tant que connecteur sans appliquer les vérifications de signature de Tailnet Lock, et passe l’image à Alpine 3.24, qui corrige plusieurs CVE du système de base. Notes complètes : https://tailscale.com/changelog',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
