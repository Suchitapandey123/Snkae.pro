import path from "path";
import fs from "fs";
import Details from "./component/Details";

export async function generateStaticParams() {
  const filePath = path.join(process.cwd(), "public/data/games.json");
  const jsonData = fs.readFileSync(filePath, "utf8");
  const gamesData = JSON.parse(jsonData);

  return gamesData.games.map((game) => ({
    id: game.id.toString(),
  }));
}

export async function generateMetadata({ params }) {
  try {
    const filePath = path.join(process.cwd(), "public/data/games.json");
    const jsonData = fs.readFileSync(filePath, "utf8");
    const gamesData = JSON.parse(jsonData);

    const game = gamesData.games.find(
      (g) => g.id.toString() === params.id
    );

    if (!game) {
      return { title: "Game Not Found | Snkae.pro", description: "Game not found" };
    }

    return {
      title: game.meta?.title?.[0] || `${game.title} - Play Online`,
      description: game.meta?.description || game.description,
    };
  } catch (error) {
    console.error(error);
    return {
      title: "Game Details | Snkae.pro",
      description: "Explore our games",
    };
  }
}

export default function GamePage({ params }) {
  return <Details params={params} />;
}
