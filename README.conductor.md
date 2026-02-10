# Conductor Setup

This project uses Conductor for development workflow orchestration.

## Configuration

Conductor uses a layered configuration system:

1. **`.conductor.json`** (committed) - Project/team settings shared across all developers
2. **`.conductor.local.json`** (gitignored) - Your personal settings and secrets (if needed)
3. **`~/.conductor/config.json`** (optional) - Your personal defaults across all projects

### Ticket System: None

No ticket integration configured for this project. Use Conductor for planning and research:

- Create implementation plans directly with `/conductor:plan`
- Research the codebase with `/conductor:research`
- Create tech plans from PRDs with `/conductor:tech-plan`

### Thoughts Directory

Documentation is stored separately at: `~/thoughts/openclaw`

Access via symlinks:
- `thoughts/shared/` - Team documentation (plans, research, handoffs)
- `thoughts/fred.li/` - Personal notes

Thoughts are automatically synced after each commit via git hooks.

### Git Configuration

- Organization: `openclaw`
- Repository: https://github.com/openclaw/openclaw

## Quick Start

```bash
# Research the codebase
/conductor:research "How does the CLI work?"

# Create an implementation plan
/conductor:plan "Add a new feature"

# Create a tech plan from a PRD
/conductor:tech-plan docs/prd.md

# Commit changes (without Claude attribution)
/conductor:commit

# Create PR with comprehensive description
/conductor:pr

# Local code review before PR
/conductor:review
```

## Workflow Settings

- Story points scale: 1 point = 1 day
- Max ticket size: 5 points (before breakdown required)
- Target epic size: 10 points (sweet spot for sprint)
- Max epic size: 15 points (before split suggested)
- Sprint duration: 2 weeks

## Commands

See all available Conductor commands:
```bash
/help conductor
```

## Reconfiguration

Run `/conductor:init` again to reconfigure settings.
