.bow-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 24px;
  background: #fffaf0;
}

.bow {
  position: relative;
  width: 260px;
  height: 180px;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.bow-loop,
.bow-tail,
.bow-knot {
  position: absolute;
  display: block;
  background: linear-gradient(
    135deg,
    #dff6f5 0%,
    #a9deda 45%,
    #7fc4c1 100%
  );
  border: 2px solid #5fa6a3;
  box-shadow: inset 0 0 10px rgba(255, 255, 255, 0.7);
}

.bow-loop {
  top: 34px;
  width: 92px;
  height: 72px;
  border-radius: 60% 45% 55% 40%;
}

.bow-loop-left {
  left: 34px;
  transform: rotate(-18deg);
}

.bow-loop-right {
  right: 34px;
  transform: scaleX(-1) rotate(-18deg);
}

.bow-tail {
  top: 88px;
  width: 46px;
  height: 88px;
  clip-path: polygon(0 0, 100% 0, 82% 100%, 50% 78%, 18% 100%);
}

.bow-tail-left {
  left: 83px;
  transform: rotate(17deg);
}

.bow-tail-right {
  right: 83px;
  transform: rotate(-17deg);
}

.bow-knot {
  top: 67px;
  left: 50%;
  width: 52px;
  height: 48px;
  border-radius: 45%;
  transform: translateX(-50%);
  z-index: 3;
}

.pull-text {
  font-family: "Cormorant Garamond", serif;
  font-size: 1.5rem;
  font-style: italic;
  color: #6fa9a6;
}