import React from 'react';
import styled from 'styled-components';

const Switch = () => {
  return (
    <StyledWrapper>
      <label className="toggle-switch">
        <input type="checkbox" />
        <div className="toggle-switch-background">
          <div className="icon-box">
            <img src="/images/icon-sad.png" alt="sad" />
            <img src="/images/icon-smile.png" alt="smile" />
          </div>
          <div className="toggle-switch-handle" />
        </div>
      </label>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .toggle-switch {
    font-size: 1em;
    position: relative;
    display: inline-block;
    width: 1.8em;
    height: 0.9em;
    cursor: pointer;
    top: 0.03em;
  }

  .toggle-switch input[type="checkbox"] {
    display: none;
  }

.toggle-switch-background {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 999em;
  background: linear-gradient(
    to bottom,
    #fafafa 0%,
    #e2e2e2 45%,
    #c9c9c9 100%
  );
  overflow: hidden;
}

.toggle-switch-background::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;

  background: linear-gradient(
    to bottom,
    rgba(255,255,255,0.9),
    rgba(255,255,255,0.05)
  );

  box-shadow:
    inset 0 4px 8px rgba(255, 255, 255, 0.95),
    inset 0 -6px 10px rgba(0, 0, 0, 0.35),
    0 10px 20px rgba(0, 0, 0, 0.4);

  z-index: 0;
  pointer-events: none;
}



.toggle-switch-handle {
  position: absolute;
  top: 0.045em;
  left: 0.045em;
  width: 0.8em;
  height: 0.8em;
  border-radius: 50%;
  background: linear-gradient(
    to bottom,
    #ffffff 0%,
    #f6f6f6 100%
  );

  /* 살짝만 입체감 */
  box-shadow:
    0 3px 6px rgba(0, 0, 0, 0.18),
    inset 0 1px 2px rgba(255, 255, 255, 0.7);

  transition: transform 0.3s ease-in-out;
  z-index: 3;
}

/* 3/4 링 */
.toggle-switch-handle::before {
  content: '';
  position: absolute;
  inset: 0.7rem;
  border-radius: 50%;
  border: 3px solid #32FB00;
  pointer-events: none;

  -webkit-mask-image: conic-gradient(
    from -90deg,
    black 0deg,
    black 235deg,
    rgba(0,0,0,0.4) 255deg,
    rgba(0,0,0,0.2) 270deg,
    transparent 300deg
  );
          mask-image: conic-gradient(
    from -90deg,
    black 0deg,
    black 235deg,
    rgba(0,0,0,0.4) 255deg,
    rgba(0,0,0,0.2) 270deg,
    transparent 300deg
  );

  animation: spin-ring 1.5s linear infinite;
}

/* 회전 애니메이션 */
@keyframes spin-ring {
  to {
    transform: rotate(-360deg);
  }
}


  .toggle-switch::before {
    content: "";
    position: absolute;
    top: -25px;
    right: -35px;
    font-size: 12px;
    font-weight: bold;
    color: #aaa;
    text-shadow: 1px 1px #fff;
    transition: color 1.5s ease-in-out;
  }

  .toggle-switch input[type="checkbox"]:checked + .toggle-switch-handle {
    transform: translateX(0.9em);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2), 0 0 0 3px #05c46b;
  }

  .toggle-switch input[type="checkbox"]:checked + .toggle-switch:before {
    content: "On";
    right: -15px;
  }

  .toggle-switch input[type="checkbox"]:checked + .toggle-switch-background .toggle-switch-handle {
    transform: translateX(0.9em);
  }
  
  .icon-box{
    display: flex;
    justify-content: space-between;
    align-item: center;
    border-radius: 999em;
    padding: 0.15em;
  }

  .icon-box img{
    position : relative;
    width: 0.73em;
    height: auto;
    top: -0.05em;
    left: 0.03em;
    z-index: 1;
  }

  `;

export default Switch;
