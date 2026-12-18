"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Marquee from "react-fast-marquee";
import Modal from "react-modal";
import ReactMarkdown from "react-markdown";
import { FaYoutube, FaTwitter } from "react-icons/fa";
import { VscGithubInverted } from "react-icons/vsc";
import Link from "next/link";

import { Card, isCardboardItem, isKnownCardContent, isRobotItem, MarqueeItem } from "@/types/card";
import rawCards from "../../public/card.json";
import MainVisual from "@/components/common/main-visual";
import { LuExternalLink, LuLink2 } from "react-icons/lu";
import CardboardBox from "@/components/decorations/CardboardBox";
import { Robot } from "@/components/decorations/Robot";

const cards = rawCards as unknown as MarqueeItem[];

export default function Page() {
  const [mounted, setMounted] = useState(false);

  // クライアントサイドレンダリングを保証
  useEffect(() => setMounted(true), []);
  const { resolvedTheme } = useTheme();
  const [modalIsOpen, setIsOpen] = useState(false);

  Modal.setAppElement("main");

  const [cardInfo, setCardInfo] = useState({
    title: "(╯•⌓•╰)",
    contents: [],
  } as Card);

  return (
    <main className="mt-9">
      <MainVisual />
      <h1>🗂️ Works</h1>
      <div className="flex justify-center">
        <Marquee
          speed={60}
          gradient={true}
          gradientColor={resolvedTheme === "light" ? "white" : "rgb(10,10,10)"}
          className="flex !items-end"
        >
          {cards.map((item: MarqueeItem, index) => {
            if (isCardboardItem(item)) {
              return <CardboardBox key={index} size={item.size} />;
            }

            if(isRobotItem(item)) {
              return <Robot color={item.color} />
            }

            return (
              <div
                key={index}
                className="card rounded-lg cursor-pointer"
                onClick={() => {
                  setCardInfo(item);
                  setIsOpen(true);
                }}
              >
                <div
                  className="card__imgframe rounded-tl-lg rounded-tr-lg"
                  style={{
                    backgroundImage: item.image ? `url(${item.image})` : "",
                  }}
                ></div>
                <div className="card__textbox rounded-bl-lg rounded-br-lg">
                  <div className="card__titletext truncate">{item.title}</div>
                  <div className="card__overviewtext truncate">
                    {item.description ? (
                      item.description
                    ) : (
                      <span className="italic text-neutral-500 dark:text-neutral-400">
                        このカードには説明がありません。
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </Marquee>
        <Modal
          isOpen={modalIsOpen}
          onRequestClose={() => setIsOpen(false)}
          closeTimeoutMS={300}
          style={{
            overlay: {
              zIndex: 100,
              backgroundColor: "#000a",
              transition: "opacity .3s ease-in-out",
              display: "flex",
              justifyContent: "center",
            },
            content: {
              minWidth: "35vw",
              maxWidth: "90vw",
              minHeight: "40%",
              height: "max-content",
              position: "absolute",
              top: "20%",
              outline: "none",
            },
          }}
          className="text-center border border-neutral-300 dark:border-neutral-800 card-window bg-neutral-50 dark:bg-neutral-900"
        >
          <div className="card-window__titlebar bg-neutral-200 dark:bg-neutral-800">
            <div className="buttons">
              <div onClick={() => setIsOpen(false)}></div>
              <div></div>
              <div></div>
            </div>
          </div>
          <div
            className="card-window__imgframe"
            style={{
              backgroundImage: cardInfo.image ? `url(${cardInfo.image})` : "",
            }}
          ></div>
          <div className="p-9">
            <h2 className="p-0">{cardInfo.title}</h2>
            <hr />
            {cardInfo.contents.map((content, index) => {
              if (isKnownCardContent(content)) {
                switch (content.type) {
                  case "link":
                    return (
                      <div className="text-left p-2" key={index}>
                        <h3 className="p-0">&#x1f517; Links</h3>
                        <ul>
                          {content.links?.map((link, index) => {
                            switch (link.title.toLowerCase()) {
                              case "youtube":
                                return (
                                  <li key={index}>
                                    <Link href={link.url}>
                                      <FaYoutube className="inline-block mr-1 text-[#f00]" />
                                      {link.title}
                                      <LuExternalLink className="inline-block ml-1" />
                                    </Link>
                                  </li>
                                );
                              case "twitter":
                                return (
                                  <li key={index}>
                                    <Link href={link.url}>
                                      <FaTwitter className="inline-block mr-1 text-[#00acee]" />
                                      {link.title}
                                      <LuExternalLink className="inline-block ml-1" />
                                    </Link>
                                  </li>
                                );
                              case "github":
                                return (
                                  <li key={index}>
                                    <Link href={link.url}>
                                      <VscGithubInverted className="inline-block mr-1 text-[#171515] dark:text-[#e8eaea]" />
                                      {link.title}
                                      <LuExternalLink className="inline-block ml-1" />
                                    </Link>
                                  </li>
                                );
                              case link.url.toLowerCase().startsWith("http") &&
                                link.title.toLowerCase():
                                return (
                                  <li key={index}>
                                    <a
                                      href={link.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <LuLink2 className="inline-block mr-1" />
                                      {link.title}
                                      <LuExternalLink className="inline-block ml-1" />
                                    </a>
                                  </li>
                                );
                              default:
                                return (
                                  <li key={index}>
                                    <Link href={link.url}>
                                      <LuLink2 className="inline-block mr-1" />
                                      {link.title}
                                    </Link>
                                  </li>
                                );
                            }
                          })}
                        </ul>
                      </div>
                    );
                  case "md":
                    return (
                      <ReactMarkdown
                        className="markdown text-left p-2 font-medium"
                        key={index}
                      >
                        {content.text}
                      </ReactMarkdown>
                    );
                }
              } else {
                console.warn("Unknown content type", content);

                return (
                  <p key={index}>
                    <span className="italic text-neutral-500 dark:text-neutral-400">
                      この内容は無効です。
                    </span>
                  </p>
                );
              }
            })}
          </div>
        </Modal>
      </div>
    </main>
  );
}
