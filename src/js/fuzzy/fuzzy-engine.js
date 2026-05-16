import { fuzzyRules } from './fuzzy-rules.js'

export function runFuzzyEngine(
  rainfallStatus,
  waterStatus
) {

  const matchedRule =
    fuzzyRules.find(rule => {

      return (
        rule.rainfall === rainfallStatus &&
        rule.water === waterStatus
      )
    })

  if (matchedRule) {
    return matchedRule.output
  }

  return 'Monitoring'
}
