import React from "react";

export default function Mapfunction() {
  const ar = ["html", "css", "javascript", "react", "java", "python"];
  const cardData = [
    {
      title: "card1",
      desc: "this is card one",
      logo: "https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=",
    },
    {
      title: "card2",
      desc: "this is card two",
      logo: "https://images.unsplash.com/photo-1526779259212-939e64788e3c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000",
    },
    {
      title: "card3",
      desc: "this is card three",
      logo: "https://image-processor-storage.s3.us-west-2.amazonaws.com/images/3cf61c1011912a2173ea4dfa260f1108/halo-of-neon-ring-illuminated-in-the-stunning-landscape-of-yosemite.jpg",
    },
    {
      title: "card4",
      desc: "this is card four",
      logo: "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-118143566.jpg",
    },
  ];
  return (
    <div>
      <h1>Map function</h1>
      <ol>
        {ar.map((item, index) => {
          return (
            <li key={index}>
              <u>{item}</u>
            </li>
          );
        })}
      </ol>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {cardData.map((card, index) => {
          return (
            <div key={index}>
              <h2>{card.title}</h2>
              <p>{card.desc}</p>
              <img src={card.logo} alt={card.title} width="300px" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
