import  { Link } from 'react-router-dom';

export default function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-beige-100 to-brown-100">
      <div 
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(139, 69, 19, 0.4), rgba(101, 67, 33, 0.5)), url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600')`
        }}
      >
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-center leading-tight">
            DineEase
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-center max-w-2xl">
            Experience exceptional dining with our premium restaurant experience
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <Link
              to="/home"
              className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl"
              style={{
                clipPath: 'circle(50% at 50% 50%)',
                width: '120px',
                height: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              🍽️
            </Link>
            <Link
              to="/menu"
              className="bg-brown-700 hover:bg-brown-800 text-beige-100 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-beige-200"
            >
              View Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
 