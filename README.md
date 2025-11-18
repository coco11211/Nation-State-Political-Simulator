# Nation-State Political Simulator

A comprehensive political and economic simulation application featuring:

## Features

### 🏛️ Political Simulator
- **Multiple Political Parties** with different ideologies (far-left to far-right)
- **Democratic Elections** with dynamic voting based on public opinion
- **Coup Mechanics** - parties can attempt to overthrow governments
- **Public Opinion System** tracking economic, political, and security satisfaction
- **Stability & Unrest** - nations can face protests, scandals, and revolutions
- **Corruption System** affecting party popularity and governance
- **Multiple Government Types**: Democracy, Autocracy, Monarchy, Military Junta, Theocracy, One-Party State

### 💰 World Trade Simulator
- **International Trade** - import and export goods between nations
- **Tariff System** - impose tariffs on trading partners
- **Currency Manipulation** - devalue or strengthen your currency
- **Trade Agreements** - establish free trade partnerships
- **Trade Balance Tracking** - monitor surpluses and deficits
- **11 Different Trade Goods**: Oil, Natural Gas, Coal, Wheat, Rice, Steel, Copper, Electronics, Automobiles, Pharmaceuticals, Luxury Goods

### 🌍 Nation Management
- **5 Fully Simulated Nations**: USA, China, Russia, Germany, Brazil
- **Economic Indicators**: GDP, Unemployment, Inflation, Exchange Rates
- **Political Metrics**: Stability, Democracy Index, Freedom Index
- **Resource Management**: Natural resources and production capacity
- **Dynamic Events**: Elections, coups, protests, scandals, economic crises

### 🎨 Features
- **Beautiful Dark Mode UI** with Figma-level design
- **Real-time Data Visualization** with interactive charts
- **Time Control**: Pause, resume, and adjust simulation speed (1x, 2x, 5x, 10x)
- **Auto-save System**: Game automatically saves every 30 seconds
- **Persistent Storage**: Save and load your games
- **Event System**: Track all major political and economic events

## Installation & Running

### Prerequisites
- Node.js 18+ installed
- Windows 11 (for building the Windows executable)

### Development Mode

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

This will launch the Electron app in development mode with hot-reload enabled.

### Build for Windows 11

To create a Windows executable:

```bash
npm run build:win
```

The installer will be created in the `release` folder.

### Alternative: Run with Vite only (Browser mode)

If you want to test just the React app without Electron:

```bash
npm run dev
```

Then open http://localhost:5173 in your browser.

## How to Play

### Dashboard
- View global statistics and all nations at a glance
- Monitor high-risk nations
- Track recent global events
- See government type distribution

### Political View
- Select a nation to manage its politics
- Hold elections to change governments
- Attempt coups to seize power
- Monitor stability, unrest, and coup risk
- Track party popularity and public opinion

### Trade View
- Manage imports and exports
- Set tariffs on other nations
- Manipulate currency exchange rates
- View trade balance and agreements
- Monitor global commodity prices

### Nations View
- Deep dive into individual nation statistics
- View economic trends and indicators
- Assess political risks
- Check natural resources and production
- Monitor treasury and finances

## Controls

- **Pause/Resume**: Control time progression
- **Game Speed**: Adjust from 1x to 10x speed
- **Save**: Manually save your game (also auto-saves)
- **Reset**: Start a new simulation

## Tips

1. **Stability is Key**: Low stability increases coup risk and unrest
2. **Watch Public Opinion**: Low approval can trigger protests and revolutions
3. **Balance Trade**: Large deficits can hurt your economy
4. **Corruption Matters**: High corruption reduces party popularity
5. **Tariffs Have Consequences**: High tariffs can damage international relations
6. **Currency Manipulation**: Use carefully - affects trade balance and inflation

## Technology Stack

- **Electron** - Desktop application framework
- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Recharts** - Data visualization
- **Framer Motion** - Animations

## License

MIT License - Feel free to modify and distribute

---

**Enjoy simulating the complex world of international politics and trade!** 🌍
