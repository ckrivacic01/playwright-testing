# ArtSentry Dashboard Comprehensive Test Plan

## Application Overview

Comprehensive test plan for the ArtSentry Dashboard, a security surveillance system that displays alarm data, statistics, and provides drill-down capabilities for detailed alarm analysis. The dashboard includes multiple interactive widgets, filtering capabilities, and integration with video surveillance feeds.

## Test Scenarios

### 1. Dashboard Basic Functionality

**Seed:** `tests/auth.setup.js`

#### 1.1. Dashboard Page Load Validation

**File:** `tests/dashboard-basic/dashboard-page-load.spec.ts`

**Steps:**
  1. Navigate to the dashboard page
    - expect: Page loads successfully
    - expect: Dashboard title 'Art Sentry Dashboard' is visible
    - expect: All main widget sections are present
  2. Verify dashboard header elements are visible
    - expect: Group selection dropdown shows 'All Groups'
    - expect: Total camera count displays correctly
    - expect: Refresh rate selector shows '5 Minutes'
    - expect: Time period selector shows default range
    - expect: Export button is present and clickable
  3. Verify all dashboard widget sections are present
    - expect: Unacknowledged Alarms by Priority section is visible
    - expect: Alarm by Priority chart is displayed
    - expect: Hot Objects widget is present
    - expect: Alarm by Reason chart is visible
    - expect: Touch Alarms by Object section exists
    - expect: Response by Priority table is shown
    - expect: Alarm by Group section is displayed
    - expect: Acknowledgments by Person table is present

#### 1.2. Group Filtering Functionality

**File:** `tests/dashboard-basic/group-filtering.spec.ts`

**Steps:**
  1. Click on the group selection dropdown
    - expect: Dropdown opens showing all available groups
    - expect: Options include 'All Groups', 'Galleries', 'Schedules', 'Property Renamed'
  2. Select 'Galleries' from the dropdown
    - expect: Dashboard data updates to show only Galleries group data
    - expect: All widgets refresh with filtered data
    - expect: Total alarm counts change to reflect filtered group
    - expect: URL or state indicates Galleries filter is applied
  3. Verify data consistency across all widgets
    - expect: All alarm counts reflect the selected group filter
    - expect: Charts and tables show only relevant data
    - expect: No data inconsistencies between widgets
  4. Switch back to 'All Groups'
    - expect: Dashboard displays all data again
    - expect: Widget counts return to full dataset values
    - expect: All sections show comprehensive data

#### 1.3. Time Period Filtering

**File:** `tests/dashboard-basic/time-period-filtering.spec.ts`

**Steps:**
  1. Click on the time period selector
    - expect: Dropdown displays time options: This Hour, Today, Yesterday, This Week, Last Week, This Month, Last Month, Custom Range
  2. Select 'Today' time period
    - expect: Dashboard updates to show only today's data
    - expect: Time range display updates to show current date
    - expect: Alarm counts adjust to reflect today's timeframe
    - expect: Charts update with appropriate time scale (hourly instead of daily)
  3. Select 'This Week' time period
    - expect: Data updates to show weekly view
    - expect: Chart X-axis adjusts to show daily increments
    - expect: Alarm counts reflect weekly timeframe
  4. Test 'Last Month' timeframe
    - expect: Historical data from previous month is displayed
    - expect: Date range indicator shows correct last month period
    - expect: All widgets show historical data appropriately

### 2. Dashboard Widget Interactions

**Seed:** `tests/auth.setup.js`

#### 2.1. Unacknowledged Alarms Widget Testing

**File:** `tests/dashboard-widgets/unacknowledged-alarms.spec.ts`

**Steps:**
  1. Verify unacknowledged alarms section displays correctly
    - expect: Section title shows 'Unacknowledged Alarms by Priority - Last 30 Days'
    - expect: Urgent and Standard alarm counts are visible
    - expect: Average time since alarm is displayed
    - expect: 'Review All' link is present
  2. Click 'Review All' link
    - expect: Navigates to Kanban view (/kanban)
    - expect: Kanban page displays all alarms
    - expect: Search functionality is available
    - expect: Alarms are organized by priority columns
  3. Click individual alarm 'Review' link
    - expect: Alarm detail panel opens
    - expect: Video player loads with alarm footage
    - expect: Alarm details are displayed in right panel
    - expect: Four tabs available: Details, Comments, Activity, Tuning

#### 2.2. Alarm Priority Chart Interactions

**File:** `tests/dashboard-widgets/alarm-priority-chart.spec.ts`

**Steps:**
  1. Verify alarm priority chart displays correctly
    - expect: Total alarms count is displayed
    - expect: Priority breakdown shows Escalated, Urgent, High, Standard counts
    - expect: Chart visualization shows trend over time
    - expect: Chart is interactive/clickable
  2. Interact with chart elements
    - expect: Hovering over chart points shows additional data
    - expect: Chart responds to user interaction
    - expect: Data points are accurately represented
  3. Verify priority counts match other widgets
    - expect: Urgent count matches unacknowledged alarms widget
    - expect: Total counts are consistent across dashboard
    - expect: No data discrepancies between widgets

#### 2.3. Hot Objects Widget Testing

**File:** `tests/dashboard-widgets/hot-objects.spec.ts`

**Steps:**
  1. Verify Hot Objects section when data is present
    - expect: Shows camera zones with highest alarm counts
    - expect: Displays percentages for each hot object
    - expect: Visual representation shows relative alarm intensity
    - expect: Total hot alarms count is displayed
  2. Test empty state for Hot Objects
    - expect: When no hot objects exist, displays 'You don't have any Hot Object' message
    - expect: Helpful text explaining what will appear here
    - expect: Section maintains proper formatting
  3. Verify hot object data accuracy
    - expect: Percentages add up correctly
    - expect: Zone names correspond to actual camera locations
    - expect: Alarm counts are consistent with other dashboard data

#### 2.4. Response Analytics Testing

**File:** `tests/dashboard-widgets/response-analytics.spec.ts`

**Steps:**
  1. Verify Response by Priority table functionality
    - expect: Table displays Priority, Total Alarms, Total Acknowledged, Avg Response Time columns
    - expect: Data is sortable by different criteria
    - expect: Progress bars show response time visualization
    - expect: Filter dropdown allows selection by Priority
  2. Test response time calculations
    - expect: Average response times are calculated correctly
    - expect: Response percentages match acknowledged vs total ratios
    - expect: Progress bars accurately represent the percentages
  3. Verify Acknowledgments by Person table
    - expect: Shows individual user acknowledgment statistics
    - expect: Displays user initials/names correctly
    - expect: Progress bars show individual performance
    - expect: Empty state displays when no acknowledgments exist

### 3. Alarm Detail Panel Functionality

**Seed:** `tests/auth.setup.js`

#### 3.1. Video Player Functionality

**File:** `tests/alarm-details/video-player.spec.ts`

**Steps:**
  1. Open an alarm for review by clicking Review link
    - expect: Alarm detail panel opens with video player on left
    - expect: Video loads correctly for the alarm event
    - expect: Timeline scrubber shows alarm duration
    - expect: Playback controls are functional
  2. Test video playback controls
    - expect: Play/pause button works correctly
    - expect: Skip backward/forward controls function
    - expect: Restart button resets video to beginning
    - expect: Playback speed control is operational
    - expect: Timeline scrubber allows seeking to specific times
  3. Test video player additional features
    - expect: Live View link navigates to alarm panel
    - expect: Zoom in/out controls work properly
    - expect: Layers control provides additional overlay options
    - expect: Video time display updates correctly during playback

#### 3.2. Alarm Details Tab Testing

**File:** `tests/alarm-details/details-tab.spec.ts`

**Steps:**
  1. Verify alarm Details tab content
    - expect: Camera name and location are displayed
    - expect: Priority level is clearly shown
    - expect: Group assignment is visible
    - expect: Event type and description are present
    - expect: Alarm timestamp and duration are accurate
    - expect: Object tags section is available
  2. Test acknowledgment functionality
    - expect: Acknowledgment status shows 'Unacknowledged' initially
    - expect: Clicking acknowledgment allows status change
    - expect: Status update is reflected in dashboard after change
  3. Test response action options
    - expect: Guard dispatched option is available
    - expect: Inspection needed toggle works
    - expect: Archive option is functional
    - expect: Download option is clickable
    - expect: Response actions are properly enabled/disabled based on alarm state
  4. Test alarm tagging functionality
    - expect: 'Add alarm tags' option is present
    - expect: Tagging interface allows adding custom tags
    - expect: Tags are saved and displayed correctly

#### 3.3. Comments and Activity Testing

**File:** `tests/alarm-details/comments-activity.spec.ts`

**Steps:**
  1. Navigate to Comments tab
    - expect: Comments interface is displayed
    - expect: Text input field for 'Write your comments' is present
    - expect: Send button is functional
    - expect: Comments are properly formatted and timestamped
  2. Add a test comment
    - expect: Comment is saved successfully
    - expect: New comment appears in the interface
    - expect: Comment includes user information and timestamp
    - expect: Multiple comments can be added
  3. Navigate to Activity tab
    - expect: Activity timeline is displayed
    - expect: Event creation information is shown
    - expect: User activity indicators are present
    - expect: Timestamps are accurate and properly formatted

#### 3.4. Tuning Tab Functionality

**File:** `tests/alarm-details/tuning-tab.spec.ts`

**Steps:**
  1. Navigate to Tuning tab
    - expect: Motion Analysis section is displayed
    - expect: Zone configuration chart is visible with values 0-100
    - expect: View Mode options are available
  2. Test View Mode options
    - expect: Normal mode is selected by default
    - expect: Grayscale, Delta, Motion, and Noise modes are selectable
    - expect: Selecting different modes changes video display accordingly
    - expect: Mode changes are reflected in the video player
  3. Verify motion analysis data
    - expect: Zone-specific analysis data is displayed
    - expect: Motion sensitivity charts show appropriate ranges
    - expect: Tuning parameters are editable where appropriate

### 4. Dashboard Export and Navigation

**Seed:** `tests/auth.setup.js`

#### 4.1. Export Functionality Testing

**File:** `tests/dashboard-export/export-features.spec.ts`

**Steps:**
  1. Click the Export button
    - expect: Export dropdown menu appears
    - expect: PDF export option is available
    - expect: Export menu is properly formatted
  2. Select PDF export option
    - expect: PDF export process initiates
    - expect: Loading indicator or confirmation is shown
    - expect: Export completes successfully or shows appropriate error handling
  3. Test export with different filters applied
    - expect: Export includes only filtered data when group filter is applied
    - expect: Time range filter affects exported data appropriately
    - expect: Export accurately reflects current dashboard state

#### 4.2. Refresh Rate Functionality

**File:** `tests/dashboard-export/refresh-rate.spec.ts`

**Steps:**
  1. Click refresh rate selector
    - expect: Dropdown shows available refresh intervals
    - expect: Options include multiple time intervals
    - expect: Current selection is clearly indicated
  2. Change refresh rate to different interval
    - expect: Dashboard begins refreshing at selected interval
    - expect: Data updates automatically at specified rate
    - expect: Visual indicators show when refresh occurs
  3. Verify refresh behavior with filters
    - expect: Automatic refresh maintains applied filters
    - expect: Filtered data updates correctly on refresh
    - expect: No filter state is lost during auto-refresh

#### 4.3. Navigation and Integration Testing

**File:** `tests/dashboard-export/navigation-integration.spec.ts`

**Steps:**
  1. Test navigation to related pages
    - expect: 'Review All' successfully navigates to Kanban view
    - expect: Alarm panel links work correctly
    - expect: Dashboard maintains state when returning from other pages
  2. Test deep linking to specific alarms
    - expect: URLs with alarm IDs load correct alarm details
    - expect: Right-panel parameter opens alarm details automatically
    - expect: URL state matches displayed content
  3. Verify left navigation menu integration
    - expect: Dashboard menu item shows active state
    - expect: Navigation between dashboard and other sections works
    - expect: User context and authentication persist across navigation

### 5. Error Handling and Edge Cases

**Seed:** `tests/auth.setup.js`

#### 5.1. Empty Data States Testing

**File:** `tests/dashboard-edge-cases/empty-states.spec.ts`

**Steps:**
  1. Apply filters that result in no data
    - expect: Appropriate 'no data' messages are displayed
    - expect: Empty state graphics and helpful text appear
    - expect: Dashboard maintains proper formatting with no data
    - expect: User can easily understand why no data is shown
  2. Test with time periods that have no alarms
    - expect: Widgets show appropriate empty states
    - expect: Charts display properly with no data points
    - expect: Tables show empty but maintain headers
    - expect: Dashboard remains functional with no data

#### 5.2. Network Error Handling

**File:** `tests/dashboard-edge-cases/network-errors.spec.ts`

**Steps:**
  1. Simulate network connectivity issues
    - expect: Dashboard shows appropriate error messages
    - expect: Retry mechanisms are available
    - expect: User is informed about connectivity issues
    - expect: Dashboard gracefully handles failed requests
  2. Test partial data loading scenarios
    - expect: Widgets that load successfully still display
    - expect: Loading states are shown for pending requests
    - expect: Error states don't break entire dashboard
    - expect: User can still interact with available data

#### 5.3. Performance and Responsiveness

**File:** `tests/dashboard-edge-cases/performance.spec.ts`

**Steps:**
  1. Test dashboard with large data sets
    - expect: Dashboard loads within acceptable time limits
    - expect: Filtering remains responsive with large data sets
    - expect: Pagination or data limiting prevents performance issues
    - expect: Memory usage remains reasonable
  2. Test responsiveness on different screen sizes
    - expect: Dashboard adapts to tablet and mobile viewports
    - expect: Critical functionality remains accessible on smaller screens
    - expect: Charts and tables remain readable
    - expect: Touch interactions work on mobile devices
