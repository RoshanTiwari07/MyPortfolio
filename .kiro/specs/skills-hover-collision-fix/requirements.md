# Requirements Document

## Introduction

Fix the collision issue in the Skills section where hover detail popups overlap with adjacent skill cards, making content unreadable and creating a poor user experience.

## Glossary

- **Skill_Card**: Individual card component displaying a skill category with icon, title, and tags
- **Hover_Popup**: Detailed information panel that appears when hovering over a completed skill card
- **Z_Index**: CSS property controlling the stacking order of positioned elements
- **Grid_Container**: Parent container holding all skill cards in a responsive grid layout

## Requirements

### Requirement 1: Prevent Hover Popup Collisions

**User Story:** As a user, I want to view skill details without overlapping content, so that I can read all information clearly.

#### Acceptance Criteria

1. WHEN a user hovers over any skill card, THE Hover_Popup SHALL appear above all other skill cards
2. WHEN multiple skill cards are visible, THE Hover_Popup SHALL not be obscured by adjacent cards
3. WHEN the Hover_Popup is displayed, THE Grid_Container SHALL allow overflow to be visible
4. THE Hover_Popup SHALL have a z-index value higher than all skill card elements

### Requirement 2: Smart Popup Positioning

**User Story:** As a user, I want hover popups to appear in optimal positions, so that they remain fully visible within the viewport.

#### Acceptance Criteria

1. WHEN a skill card is in the top row, THE Hover_Popup SHALL appear below the card
2. WHEN a skill card is in the bottom row, THE Hover_Popup SHALL appear above the card
3. WHEN a skill card is on the left edge, THE Hover_Popup SHALL align to the left
4. WHEN a skill card is on the right edge, THE Hover_Popup SHALL align to the right or adjust leftward to stay in viewport

### Requirement 3: Visual Hierarchy and Clarity

**User Story:** As a user, I want the hover popup to be visually distinct, so that I can easily distinguish it from background content.

#### Acceptance Criteria

1. THE Hover_Popup SHALL have a semi-transparent backdrop or shadow to separate it from background content
2. THE Hover_Popup SHALL have sufficient contrast against the terminal background
3. WHEN the Hover_Popup is displayed, THE parent skill card SHALL remain visible but slightly dimmed
4. THE Hover_Popup SHALL have smooth entrance and exit animations

### Requirement 4: Responsive Behavior

**User Story:** As a user on different screen sizes, I want hover popups to work correctly, so that I can view details on any device.

#### Acceptance Criteria

1. WHEN viewing on mobile devices (< 640px), THE Hover_Popup SHALL be disabled or use click interaction instead
2. WHEN viewing on tablet devices (640px - 1024px), THE Hover_Popup SHALL adjust width to fit viewport
3. WHEN viewing on desktop devices (> 1024px), THE Hover_Popup SHALL display at full width
4. THE Hover_Popup SHALL never extend beyond the viewport boundaries
