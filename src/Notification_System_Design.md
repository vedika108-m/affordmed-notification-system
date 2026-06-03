# Notification System Design

## Features
- All Notifications page
- Priority Notifications page
- Notification type filtering
- Top N priority filtering
- Viewed vs New notification distinction
- Responsive desktop and mobile layout

## Priority Logic
Priority is calculated using notification type and recency.

Priority order:
1. Placement
2. Result
3. Event

If two notifications have the same type, the latest timestamp is shown first.

## Pages
### All Notifications Page
Displays all notifications and allows filtering by type:
- All
- Placement
- Result
- Event

### Priority Notifications Page
Displays top priority notifications using Top 3, Top 5, and Top 10 limits.

## Technology Used
- React
- Vite
- React Router DOM
- Vanilla CSS

## Viewed and New Notifications
New notifications are highlighted with a blue border and badge.
Viewed notifications are shown with a grey style and lower opacity.