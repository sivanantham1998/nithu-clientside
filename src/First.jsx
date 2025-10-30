import styles from "./Demo.module.css";
export default function First() {
  const name = "Neethu";
  console.log(name);
  const location = "Erode";
  let lk =
    "https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=";
  let pageLk = "https://www.google.com/imghp";
  return (
    <div>
      <h1>{name}</h1>
      <p className={styles.heading}>{location}</p>
      <img src={lk} alt="" height={"200px"} />
      <a href={pageLk} className={styles.demo}>
        Page link
      </a>
      <h4>
        {Math.random()}
        <br />
        {Math.abs(-30)}
        <br />
        {Math.sqrt(100)}
      </h4>
    </div>
  );
}
