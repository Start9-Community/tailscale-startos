import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v_1_104_7_1 } from './v1.104.7_1'

export const versionGraph = VersionGraph.of({
  current,
  other: [v_1_104_7_1],
})
