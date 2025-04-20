# Budget Tracker

A private web application for managing accounts, tracking transactions, and visualizing financial data using interactive charts.

## Features

- View and manage accounts.
- Collate and sum transactions by category or account.
- Visualize data with Pie, Bar, and Tree Map charts.

## Tech Stack

- **Frontend**: React, TypeScript, Recharts
- **Backend**: Ruby on Rails
- **Styling**: Tailwind CSS

## Setup

1. **Install Dependencies**:
   - Backend: `bundle install`
   - Frontend: `cd app/frontend && npm install`

2. **Setup Database**:
   ```bash
   rails db:create db:migrate db:seed
   ```

3. **Run Servers**:
   - Backend: `rails server`
   - Frontend: `cd app/frontend && npm run dev`

4. **Access the App**:
   Open your browser and navigate to `http://localhost:3000`.
