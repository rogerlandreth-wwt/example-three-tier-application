export default function MonkeyPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 dark:from-purple-900 dark:via-pink-900 dark:to-orange-900">
      <div className="text-center space-y-8">
        <h1 className="text-6xl font-bold text-white drop-shadow-lg animate-pulse">
          Dancing Monkey! 🎉
        </h1>
        
        <div className="relative">
          {/* Main dancing monkey */}
          <div className="text-9xl animate-dance">
            🐵
          </div>
          
          {/* Floating music notes */}
          <div className="absolute -top-10 -left-10 text-4xl animate-float-1">
            🎵
          </div>
          <div className="absolute -top-5 -right-10 text-3xl animate-float-2">
            🎶
          </div>
          <div className="absolute top-10 -left-16 text-3xl animate-float-3">
            🎵
          </div>
        </div>
        
        <div className="space-y-4">
          <p className="text-2xl text-white font-semibold animate-bounce">
            Look at me dance!
          </p>
          
          <div className="flex gap-4 justify-center text-4xl">
            <span className="animate-spin-slow">💃</span>
            <span className="animate-wiggle">🕺</span>
            <span className="animate-spin-slow">💃</span>
          </div>
        </div>
        
        <a 
          href="/"
          className="inline-block mt-8 px-6 py-3 bg-white text-purple-600 font-bold rounded-full shadow-lg hover:bg-purple-100 transition-all hover:scale-110"
        >
          ← Back to Tasks
        </a>
      </div>
      
      <style jsx>{`
        @keyframes dance {
          0%, 100% {
            transform: translateY(0) rotate(0deg) scale(1);
          }
          10% {
            transform: translateY(-20px) rotate(-5deg) scale(1.1);
          }
          20% {
            transform: translateY(0) rotate(5deg) scale(1);
          }
          30% {
            transform: translateY(-15px) rotate(-3deg) scale(1.05);
          }
          40% {
            transform: translateY(0) rotate(3deg) scale(1);
          }
          50% {
            transform: translateY(-25px) rotate(0deg) scale(1.15);
          }
          60% {
            transform: translateY(0) rotate(-5deg) scale(1);
          }
          70% {
            transform: translateY(-10px) rotate(5deg) scale(1.08);
          }
          80% {
            transform: translateY(0) rotate(-3deg) scale(1);
          }
          90% {
            transform: translateY(-20px) rotate(3deg) scale(1.1);
          }
        }
        
        @keyframes float-1 {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-30px) translateX(10px);
            opacity: 1;
          }
        }
        
        @keyframes float-2 {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.7;
          }
          50% {
            transform: translateY(-40px) translateX(-15px);
            opacity: 1;
          }
        }
        
        @keyframes float-3 {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-35px) translateX(20px);
            opacity: 1;
          }
        }
        
        @keyframes wiggle {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(-15deg);
          }
          75% {
            transform: rotate(15deg);
          }
        }
        
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        .animate-dance {
          animation: dance 2s ease-in-out infinite;
        }
        
        .animate-float-1 {
          animation: float-1 3s ease-in-out infinite;
        }
        
        .animate-float-2 {
          animation: float-2 4s ease-in-out infinite;
        }
        
        .animate-float-3 {
          animation: float-3 3.5s ease-in-out infinite;
        }
        
        .animate-wiggle {
          animation: wiggle 1s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
}
