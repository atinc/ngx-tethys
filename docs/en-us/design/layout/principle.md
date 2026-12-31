---
title: Rule Overview
order: 10
---

## Dimensions

- The left primary navigation is 60px wide; notifications are 360px wide;
- The top primary navigation is 52px high; the secondary navigation is 48px high;
- Module spacing in the content area is 8px throughout

## Visuals

- The left primary navigation serves as the parent navigation and carries the highest importance; use #48525C to be closer to the software development scenario;
- The secondary navigation area and content area use a white background; where visual emphasis is needed, use "color change" or "bolding" in typography;
- "12px" and "14px" are the standard navigation font sizes; navigation headings use "16px"

## Interaction

- Show tips on hover over the left primary navigation;
- Tab switching between the top primary and secondary navigation should be smooth and natural, with response times that are not too long;
- The notification modal expands along the z-axis, reducing occupied space, increasing visible content area, and improving user access efficiency;

## Basic Layout

### Sidebar-Top Responsive Layout

The sidebar navigation uses a left-right structure in page layout. The primary navigation is generally placed at a fixed position on the left of the page, and auxiliary menus are placed at the top of the workspace. Content adapts to the browser terminal, improving the utilization of horizontal space. The sidebar navigation pattern has strong hierarchical scalability, allowing primary, secondary, and tertiary navigation items to be displayed more smoothly and with clear relationships. Sidebar navigation also supports collapsing, leaving more display space for the visible area.


<div align=center>
<img src="assets/images/layout/sidebar.png" />
</div>

### Popup Responsive Layout

There are currently 3 popup widths:
- "660px" is suitable for settings and feedback flows with fewer fields;
- "800px" is used for settings with more fields and more complex interactions; the height adapts, scrolling internally when a certain height is reached, with the bottom button fixed;
- "980px" is the most used detail page width, carrying more information and more interactions.

<div align=center>
<img src="assets/images/layout/dialog.png" />
</div>
