import { AthenaBoonDefinitions } from '../../../domain/models/hades/boons/definitions/athena';

import { BoonDisplay } from '../../components/boonDisplay/BoonDisplay';

export function HadesBoons() {
  return (
    <>
      {Object.entries(AthenaBoonDefinitions).map(([, boon]) => (
        <BoonDisplay key={boon.id} boon={boon}/>
      ))}
    </>
  )
}