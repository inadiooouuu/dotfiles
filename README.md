# My Dotfiles Gweh

Collection of configuration files and dotfiles managed with [chezmoi](https://www.chezmoi.io/).

## Configured Tools

This repository is focused exclusively on the following development tools:

| Tool | Configured Under |
|------|-------------|
| **Hyprland** | `~/.config/hypr` |
| **Neovim** with [NvChad](https://nvchad.com/) | `~/.config/nvim` |
| **Kitty** | `~/.config/kitty` |
| **Zed** | `~/.config/zed` |
| **Claude Code** | `~/.claude` |
| **Antigravity CLI** | `~/.antigravity` |
| **Fontconfig** | `~/.config/fontconfig` |

## Prerequisites

- [chezmoi](https://www.chezmoi.io/) installed on the system
- Git configured with your identity

## Installation & Usage

To apply these dotfiles to your system:

```bash
chezmoi init https://github.com/yourusername/dotfiles.git
chezmoi apply
```

Or if already have chezmoi initialized:

```bash
chezmoi pull
```
To preview the changes:
```bash
chezmoi diff
```
To apply:
```bash
chezmoi apply
```

## Repository Structure

```
dotfiles/
├── home/                 # Chezmoi root (maps to ~/.config, ~/, etc.)
│   ├── dot_antigravity/ # ~/.antigravity/ config
│   ├── dot_claude/      # ~/.claude/ settings & instructions
│   ├── dot_config/      # ~/.config/ contents
│   │   ├── hypr/        # Hyprland configs, user overrides & scripts
│   │   ├── nvim/        # Neovim (NvChad)
│   │   ├── kitty/       # Kitty
│   │   ├── zed/         # Zed Editor
│   │   └── fontconfig/  # Fontconfig (JetBrains Mono)
│   ├── dot_zsh/         # ~/.zsh/ contents
│   └── dot_zshenv       # ~/.zshenv
└── README.md
```

## License

MIT
