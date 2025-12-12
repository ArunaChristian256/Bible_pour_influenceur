import React from 'react';
import { Heart, MessageSquare, Award } from 'lucide-react';

export const Community: React.FC = () => {
  const posts = [
    {
      id: 1,
      user: "Léa",
      avatar: "https://picsum.photos/seed/lea/100/100",
      content: "J'ai fini le challenge '7 jours de gratitude' ! C'était incroyable de voir comment Dieu agit dans les petits détails. 🙏✨",
      likes: 24,
      comments: 5,
      badge: "Gratitude Master"
    },
    {
      id: 2,
      user: "Thomas",
      avatar: "https://picsum.photos/seed/thomas/100/100",
      content: "Verset préféré du moment : Philippiens 4:13. Je peux tout par celui qui me fortifie ! 💪",
      likes: 42,
      comments: 12,
      image: "https://picsum.photos/seed/bibleStudy/600/300"
    }
  ];

  return (
    <div className="h-full bg-gray-50 pb-24 overflow-y-auto">
      <div className="p-6 pt-12 bg-white sticky top-0 z-10 shadow-sm">
        <h2 className="text-2xl font-heading font-bold text-gray-800">Communauté</h2>
        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar">
          <div className="flex flex-col items-center gap-1 min-w-[60px]">
             <div className="w-14 h-14 rounded-full border-2 border-brand-purple p-1">
               <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center font-bold text-xl text-brand-purple">+</div>
             </div>
             <span className="text-[10px] text-gray-500">Story</span>
          </div>
          {[1,2,3,4,5].map(i => (
             <div key={i} className="flex flex-col items-center gap-1 min-w-[60px]">
             <div className="w-14 h-14 rounded-full border-2 border-brand-gold p-1">
               <img src={`https://picsum.photos/seed/user${i}/100/100`} className="w-full h-full rounded-full object-cover" alt="user" />
             </div>
             <span className="text-[10px] text-gray-500">User {i}</span>
          </div>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {posts.map(post => (
          <div key={post.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <img src={post.avatar} alt={post.user} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-gray-800 text-sm">{post.user}</h4>
                {post.badge && (
                  <span className="text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-semibold flex items-center gap-1 w-fit">
                    <Award size={10} /> {post.badge}
                  </span>
                )}
              </div>
            </div>
            
            <p className="text-gray-600 text-sm mb-3 leading-relaxed">{post.content}</p>
            
            {post.image && (
              <img src={post.image} alt="Content" className="w-full h-40 object-cover rounded-xl mb-3" />
            )}

            <div className="flex items-center gap-6 pt-2 border-t border-gray-50">
              <button className="flex items-center gap-1 text-gray-400 hover:text-pink-500 transition-colors text-sm font-medium">
                <Heart size={18} /> {post.likes}
              </button>
              <button className="flex items-center gap-1 text-gray-400 hover:text-blue-500 transition-colors text-sm font-medium">
                <MessageSquare size={18} /> {post.comments}
              </button>
            </div>
          </div>
        ))}

        <div className="bg-gradient-to-r from-brand-blue to-cyan-500 rounded-2xl p-6 text-white text-center shadow-lg">
          <h3 className="font-bold text-lg mb-2">Challenge de groupe</h3>
          <p className="text-sm opacity-90 mb-4">Invite 3 amis à lire la Bible avec toi cette semaine !</p>
          <button className="bg-white text-brand-blue px-6 py-2 rounded-full font-bold text-sm shadow-md active:scale-95 transition-transform">
            Rejoindre
          </button>
        </div>
      </div>
    </div>
  );
};