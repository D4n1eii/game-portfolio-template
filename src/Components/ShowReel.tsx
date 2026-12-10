import React from "react";
import { styled } from "styled-components";
import { showreel } from "../data";
import { Container, Eyebrow, Section, SectionLead, SectionTitle } from "../Styles/StyledComponents";

const FrameWrap = styled.div`
  margin-top: 24px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25);
`;

const VideoRatio = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #04070f;

  iframe,
  video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }
`;

const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 14px 18px;
  border-top: 1px solid var(--line);
`;

const Tag = styled.span`
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.04);
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 500;
`;

const Showreel: React.FC = () => {
  if (!showreel.youtubeId && !showreel.videoUrl) return null;

  return (
    <Section id="reel">
      <Container>
        <Eyebrow>{showreel.eyebrow}</Eyebrow>
        <SectionTitle>{showreel.title}</SectionTitle>
        <SectionLead>{showreel.lead}</SectionLead>

        <FrameWrap>
          <VideoRatio>
            {showreel.youtubeId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${showreel.youtubeId}?rel=0`}
                title={showreel.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            ) : (
              <video
                src={showreel.videoUrl}
                poster={showreel.poster}
                controls
                playsInline
                preload="metadata"
              />
            )}
          </VideoRatio>

          {showreel.highlights && showreel.highlights.length > 0 && (
            <TagRow>
              {showreel.highlights.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </TagRow>
          )}
        </FrameWrap>
      </Container>
    </Section>
  );
};

export default Showreel;