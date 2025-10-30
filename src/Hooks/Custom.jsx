import { useState } from "react";

export default function Custom(initialValue) {
  const [number, setNumber] = useState(initialValue);
  const increment = () => setNumber((n) => n + 1);
  return [number, increment];
}
