# Video Conferencing App

A web-based video conferencing application built with React, where users can join a room and talk face-to-face in real time.

**Live demo:** https://video-confrencing-ie7v.vercel.app/

---

## Features

> Edit this list to match what your app actually supports.

- Create and join video meeting rooms
- Real-time audio and video communication
- Mute / unmute microphone
- Turn camera on / off
- Responsive UI for desktop and mobile browsers
- Deployed on Vercel

## Tech Stack

| Layer      | Technology                                      |
| ---------- | ----------------------------------------------- |
| Frontend   | React (bootstrapped with Create React App)      |
| Real-time  | WebRTC *(add Socket.io / PeerJS / etc. if used)*|
| Hosting    | Vercel                                          |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or later
- npm or yarn
- A modern browser with camera and microphone access (Chrome, Edge, Firefox, Safari)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd <your-project-folder>

# Install dependencies
npm install
```

### Running Locally

```bash
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000). Allow camera and microphone permissions when the browser asks.

### Build for Production

```bash
npm run build
```

The optimized build is created in the `build/` folder.

## Environment Variables

If your project uses a signaling server or API, create a `.env` file in the project root:

```env
REACT_APP_SERVER_URL=<your-backend-or-signaling-server-url>
```

## Usage

1. Open the app in your browser.
2. Allow access to your camera and microphone.
3. Create a new room or enter an existing room ID.
4. Share the room link with others so they can join.
5. Use the on-screen controls to mute, toggle video, or leave the call.

## Project Structure

```
├── public/          # Static assets and index.html
├── src/
│   ├── components/  # Reusable UI components
│   ├── App.js       # Root component
│   └── index.js     # Entry point
├── package.json
└── README.md
```

> Adjust this to match your real folder layout.

## Deployment

This project is deployed on [Vercel](https://vercel.com/).

1. Push the code to GitHub.
2. Import the repository in Vercel.
3. Set any required environment variables.
4. Deploy. Vercel will build and host the app automatically.

## Troubleshooting

- **Camera or mic not working:** Check browser permissions and make sure no other app is using the devices.
- **Blank page:** Make sure JavaScript is enabled in your browser.
- **Can't connect to other users:** Camera and mic access require HTTPS (or `localhost`). Verify your signaling server is running and reachable.

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

## License

This project is licensed under the [MIT License](LICENSE).

## Author

Made by **<your-name>** - [GitHub]([https://github.com/<Bhushan-Kumar-1](https://github.com/Bhushan-kumar-1/Video-Confrencing)>)
