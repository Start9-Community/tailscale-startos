import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.106.3:0',
  releaseNotes: {
    en_US:
      'Updated Tailscale to 1.106.3. WireGuard handshakes with supported peers now include post-quantum key exchange (ML-KEM-768), throughput improves when talking to several peers at once, and client logs resume uploading after a network outage. Full notes: https://tailscale.com/changelog',
    es_ES:
      'Actualiza Tailscale a 1.106.3. Los handshakes de WireGuard con pares compatibles ahora incluyen intercambio de claves poscuántico (ML-KEM-768), el rendimiento mejora al comunicarse con varios pares a la vez y los registros del cliente se vuelven a subir tras un corte de red. Notas completas: https://tailscale.com/changelog',
    de_DE:
      'Aktualisiert Tailscale auf 1.106.3. WireGuard-Handshakes mit unterstützten Peers enthalten jetzt einen Post-Quanten-Schlüsselaustausch (ML-KEM-768), der Durchsatz steigt bei Verbindungen zu mehreren Peers gleichzeitig, und Client-Logs werden nach einem Netzwerkausfall wieder hochgeladen. Vollständige Hinweise: https://tailscale.com/changelog',
    pl_PL:
      'Aktualizuje Tailscale do 1.106.3. Uzgadnianie WireGuard z obsługiwanymi węzłami obejmuje teraz postkwantową wymianę kluczy (ML-KEM-768), przepustowość rośnie przy komunikacji z wieloma węzłami naraz, a logi klienta znów są wysyłane po awarii sieci. Pełne informacje: https://tailscale.com/changelog',
    fr_FR:
      'Met à jour Tailscale vers 1.106.3. Les handshakes WireGuard avec les pairs compatibles incluent désormais un échange de clés post-quantique (ML-KEM-768), le débit s’améliore lors des échanges avec plusieurs pairs à la fois et les journaux du client reprennent leur envoi après une coupure réseau. Notes complètes : https://tailscale.com/changelog',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
