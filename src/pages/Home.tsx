import Sidebar from '../components/Sidebar';

const Home = () => (
  <div className="min-h-screen bg-gray-900 text-gray-100 flex">
    <Sidebar />
    <main className="flex-1 p-6 flex items-center justify-center">
      <h1 className="text-3xl font-bold text-green-accent text-center">Welcome to EcoERP</h1>
    </main>
  </div>
);

export default Home;
