/**
 * Artico IELTS Interactive Lab Dispatcher
 * Routes an `interactiveLab` Study block to the matching skill-native lab component.
 * Passes `key={lab.id}` so switching units resets local lab state cleanly.
 */

import React from 'react'
import { getInteractiveLab } from './labData'
import ListeningStudioLab from './ListeningStudioLab'
import ReadingEvidenceLab from './ReadingEvidenceLab'
import WritingWorkshopLab from './WritingWorkshopLab'
import SpeakingConversationLab from './SpeakingConversationLab'
import './ielts-labs.css'

export default function IeltsInteractiveLab({ labId }) {
  const lab = getInteractiveLab(labId)
  if (!lab) {
    return null
  }
  switch (lab.skill) {
    case 'listening':
      return <ListeningStudioLab key={lab.id} lab={lab} />
    case 'reading':
      return <ReadingEvidenceLab key={lab.id} lab={lab} />
    case 'writing':
      return <WritingWorkshopLab key={lab.id} lab={lab} />
    case 'speaking':
      return <SpeakingConversationLab key={lab.id} lab={lab} />
    default:
      return null
  }
}
