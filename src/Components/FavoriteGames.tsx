import React from "react";
import { styled } from "styled-components";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "../Styles/StyledComponents";
import { favoriteGames, GeneratedGame } from "../favoriteGames.generated";

const extraGames: GeneratedGame[] = [
  {
    title: "Hyper Light Drifter",
    studio: "Heart Machine",
    genre: "Top-Down RPG",
    note: "Explore a beautiful, vast and ruined world riddled with dangers and lost technologies.",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/257850/header.jpg",
    url: "https://store.steampowered.com/app/257850/",
  },
  {
    title: "Bloodborne",
    studio: "FromSoftware",
    genre: "Action RPG",
    note: "Hunt your nightmares as you search for answers in the ancient city of Yharnam, now cursed with a strange endemic illness spreading through the streets.",
    cover: "https://image.api.playstation.com/vulcan/img/rnd/202010/2614/Sy5e8DmeKIJVjlAGraPAJYkT.png",
    url: "https://www.playstation.com/en-us/games/bloodborne/",
  },
  {
    title: "Mouthwashing",
    studio: "Wrong Organ",
    genre: "Psychological Horror",
    note: "A first-person horror game following the dying crew of a shipwrecked space freighter stranded in the empty reaches of space.",
    cover: "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2475490/header.jpg",
    url: "https://store.steampowered.com/app/2475490/Mouthwashing/",
  },
];

const allGames = [...favoriteGames, ...extraGames];

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-top: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.a`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: var(--surface);
  transition: border-color 0.2s, transform 0.2s;

  &:hover {
    transform: translateY(-2px);
    border-color: var(--line-strong);
  }
`;

const CoverWrap = styled.div`
  width: 100%;
  aspect-ratio: 460 / 215;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: rgba(4, 7, 15, 0.45);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  font-size: 0.7rem;
  color: var(--faint);

  span:last-child {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const Tag = styled.span`
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.04);
  color: var(--accent);
  font-weight: 500;
  white-space: nowrap;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.3;
`;

const Note = styled.p`
  margin: 0;
  font-size: 0.8rem;
  line-height: 1.45;
  color: var(--muted, var(--faint));
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const FavoriteGames: React.FC = () => {
  return (
    <Section id="games">
      <Container>
        <Eyebrow>Inspiration</Eyebrow>
        <SectionTitle>Favorite Games</SectionTitle>
        <SectionLead>Games that I really enjoy and appreciate.</SectionLead>

        <Grid>
          {allGames.map((game) => (
            <Card
              key={game.title}
              as={game.url ? "a" : "div"}
              href={game.url}
              target={game.url ? "_blank" : undefined}
              rel={game.url ? "noopener noreferrer" : undefined}
            >
              <CoverWrap>
                <img src={game.cover} alt={`${game.title} cover art`} loading="lazy" />
              </CoverWrap>
              <Meta>
                <Tag>{game.genre}</Tag>
                {game.studio && <span>{game.studio}</span>}
              </Meta>
              <Title>{game.title}</Title>
              <Note>{game.note}</Note>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  );
};

export default FavoriteGames;