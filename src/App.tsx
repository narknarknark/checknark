// ... (your existing imports)

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'proxy' | 'game'>('home');
  const [initialSearchQuery, setInitialSearchQuery] = useState('');
  const [showGamesDropdown, setShowGamesDropdown] = useState(false);
  const [currentGamePath, setCurrentGamePath] = useState('');

  const games = [
    { name: 'The Binding of Isaac', path: '/games/tboi.html' },
    { name: 'Drift Boss', path: '/games/driftboss.html' },
    { name: 'Kart Bros', path: '/games/kart.html' },
    { name: 'Moto X3M', path: '/games/motox3m.html' },
    { name: 'Happy Wheels', path: '/games/happy.html' },
    { name: 'OvO', path: '/games/ovo.html' },
    { name: 'BTD5', path: '/games/btd5.html' },
    { name: 'Minecraft 1.5.2', path: '/games/eagler.html' },
    { name: 'skibidi', path: '/games/eagler.html'},
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      const target = event.target;
      if (!target.closest('.dropdown-container')) {
        setShowGamesDropdown(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleGameClick = (path) => {
    setCurrentGamePath(path);
    setCurrentPage('game');
    setShowGamesDropdown(false); // Close dropdown
    // Optional: Update the URL in the browser without reloading
    window.history.pushState(null, '', path);
  };
  
  const renderGame = () => {
    return (
      <div className="min-h-screen bg-[#3a3a3a] p-4">
        <button
          onClick={() => {
            setCurrentPage('home');
            window.history.pushState(null, '', '/');
          }}
          className="text-white bg-[crimson] p-2 rounded"
        >
          Back to Home
        </button>
        <div className="flex-grow flex items-center justify-center">
          {/* Use the currentGamePath to display your game content,
              e.g., in an iframe */}
          <iframe
            src={currentGamePath}
            title="Game"
            className="w-full h-screen border-none"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    );
  };

  if (currentPage === 'proxy') {
    return <ProxyPage onBack={() => setCurrentPage('home')} initialQuery={initialSearchQuery} />;
  }

  if (currentPage === 'game') {
    return renderGame();
  }

  // Your homepage render logic
  return (
    <div className="min-h-screen bg-[#3a3a3a]">
      {/* ... (Banner) ... */}
      <div className="bg-gradient-to-br from-[#1a1a1a] to-[#2d2d2d] shadow-lg">
        <div className="container mx-auto px-8 py-8">
          <div className="flex items-center justify-between">
            {/* ... (Logo and Title) ... */}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-8 py-16">
        <div className="max-w-3xl mx-auto">
          {/* Games dropdown menu */}
          <div className="relative inline-block dropdown-container">
            <button
              onClick={() => setShowGamesDropdown(!showGamesDropdown)}
              className="flex items-center gap-2 text-white bg-[crimson] hover:bg-red-700 transition-colors duration-200 py-3 px-6 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-opacity-50"
            >
              Games
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  showGamesDropdown ? 'transform rotate-180' : ''
                }`}
              />
            </button>
            {showGamesDropdown && (
              <div className="dropdown-menu absolute z-50 top-full left-0 mt-2 w-56 bg-[#3a3a3a] border border-gray-600 rounded-md shadow-lg">
                {games.map((game) => (
                  <div
                    key={game.name}
                    onClick={() => handleGameClick(game.path)}
                    className="w-full text-left py-2 px-4 text-white hover:bg-[#4a4a4a] transition-colors duration-200 cursor-pointer"
                  >
                    {game.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// ... (ProxyPage component is not included here but would be in a separate file)
