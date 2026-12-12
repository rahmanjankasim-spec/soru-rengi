import type { Register } from 'claude-code'

// Color for the person's own prompts; Claude's replies keep their usual look.
const PROMPT_COLOR = '#ffd75f'

export const register: Register = on => {
  on('ui.render', { component: 'UserMessage', props: { origin: { kind: 'composer' } } }, ($, e, next) => {
    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box flexDirection="row">
        <Text color={PROMPT_COLOR} bold>{'❯ '}</Text>
        <Text color={PROMPT_COLOR}>{e.props.text}</Text>
      </Box>
    )
  })
}
