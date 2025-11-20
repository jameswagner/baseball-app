import PlayerList from './components/PlayerList';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-center text-gray-900">Baseball Stats</h1>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <PlayerList />
      </main>
    </div>
  );
}

export default App;
