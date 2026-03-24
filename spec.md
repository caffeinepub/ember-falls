# Ember Falls – Battle Royale Landing Page

## Current State
New project. No existing application files.

## Requested Changes (Diff)

### Add
- Full single-page landing site for a Free Fire-inspired battle royale game called "Ember Falls"
- Sticky header/nav with logo, nav links, and Pre-Register CTA button
- Cinematic hero section with background art, headline, and app store download buttons
- Game Features section (4-column grid of feature cards)
- Live Leaderboard preview section (top 3 players)
- Character highlights section (3 character profile cards)
- Pre-Registration form section (name + email + submit)
- Footer with brand, social links, and site links
- Backend: store pre-registrations (name + email), return leaderboard data, store player/character data

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Generate Motoko backend: pre-registration storage, leaderboard query, character/feature data
2. Generate hero background and character art images
3. Build React frontend matching the dark cinematic design
4. Wire pre-registration form to backend
5. Display leaderboard from backend data
