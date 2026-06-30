export type Post = {
  id: number;
  username: string;
  profileImage: string[];
  postImage: string;
  caption?: string;
  likes: number;
  comments: number;
  saves: number;
  shares: number;
};

export type storyItem = {
  id: number;
  username: string;
  imageUrl: string;
};

const posts: Post[] = [
  {
    id: 1,
    username: "anuj_saini",
    profileImage: "https://i.pravatar.cc/150?img=12",
    postImage: "https://picsum.photos/600/400?random=1",
    caption: "Peaceful vibes 🌊",
  },
  {
    id: 2,
    username: "rahul_dev",
    profileImage: "https://i.pravatar.cc/150?img=5",
    postImage: "https://picsum.photos/600/400?random=2",
    caption: "Dream car 🏎️🔥",
  },
  {
    id: 3,
    username: "neha_sharma",
    profileImage: "https://i.pravatar.cc/150?img=32",
    postImage: "https://picsum.photos/600/400?random=3",
    caption: "Feeling confident 💃",
  },
  {
    id: 4,
    username: "rohit_verma",
    profileImage: "https://i.pravatar.cc/150?img=8",
    postImage: "https://picsum.photos/600/400?random=4",
    caption: "No pain no gain 💪",
  },
  {
    id: 5,
    username: "simran_kaur",
    profileImage: "https://i.pravatar.cc/150?img=25",
    postImage: "https://picsum.photos/600/400?random=5",
    caption: "Food is love 🍕❤️",
  },
  {
    id: 6,
    username: "vikas_gupta",
    profileImage: "https://i.pravatar.cc/150?img=15",
    postImage: "https://picsum.photos/600/400?random=6",
    caption: "Lost in the mountains 🏔️",
  },
  {
    id: 7,
    username: "priya_mehta",
    profileImage: "https://i.pravatar.cc/150?img=45",
    postImage: "https://picsum.photos/600/400?random=7",
    caption: "Coffee time ☕",
  },
  {
    id: 8,
    username: "aman_singh",
    profileImage: "https://i.pravatar.cc/150?img=20",
    postImage: "https://picsum.photos/600/400?random=8",
    caption: "Code. Sleep. Repeat 💻",
  },
  {
    id: 9,
    username: "kavita_jain",
    profileImage: "https://i.pravatar.cc/150?img=30",
    postImage: "https://picsum.photos/600/400?random=9",
    caption: "Golden hour 🌅",
  },
  {
    id: 10,
    username: "deepak_yadav",
    profileImage: "https://i.pravatar.cc/150?img=18",
    postImage: "https://picsum.photos/600/400?random=10",
    caption: "Ride till freedom 🏍️",
  },
];

export default posts;
