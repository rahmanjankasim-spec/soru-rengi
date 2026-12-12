# soru-rengi

A Claude Code mod that draws your own prompts in yellow with a `❯` marker, so your questions stand apart from Claude's replies in the transcript. Claude's answers keep their normal look, including bold text, lists and code blocks. To pick another color, change `PROMPT_COLOR` in `hooks/register.tsx`.

## Install

At the prompt of a terminal session:

```
/plugin install soru-rengi --marketplace rahmanjankasim-spec/soru-rengi
```

Answer `y` to add the marketplace, then press Enter to choose the user scope.

From a shell:

```
claude plugin install soru-rengi --marketplace rahmanjankasim-spec/soru-rengi
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `rahmanjankasim-spec/soru-rengi`, then Add plugin.
