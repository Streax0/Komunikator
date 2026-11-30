main > #main-content {
  display: none;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  gap: 20px;
  align-items: stretch;
}

main > #main-content[style*="block"] {
  display: flex !important;
}

#room-status {
  display: none;
  box-sizing: border-box;
  min-height: 54px;
  padding: 12px;
  color: white;
  font-weight: 700;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  width: 100%;
  background-color: rgba(255, 255, 255, 0.15);
  text-align: center;
  margin: 10px 0 5px;
}

nav ol li input[type="text"] {
  border: 1px solid #212325;
  outline: none;
  color: #17223b;
}

nav ol li input[type="text"]:focus {
  width: clamp(220px, 25vw, 450px);
  outline: none;
  box-shadow: 0 0 0 2px rgb(212, 207, 207);
  transition: width 0.3s ease, box-shadow 0.3s ease;
}

.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.switch .slider {
  position: absolute;
  cursor: pointer;
  top: 0; 
  left: 0; 
  right: 0; 
  bottom: 0;
  background-color: #eff6ff;
  transition: .4s;
}

.switch .slider:before {
  position: absolute;
  content: "";
  height: 18px; 
  width: 18px;
  left: 3px; 
  bottom: 3px;
  background-color: #2563eb;
  transition: .4s;
}

.switch input:checked + .slider {
  background-color: #213b50;
}

.switch input:checked + .slider::before {
  transform: translateX(26px);
}

.switch .slider.round {
  border-radius: 24px;
}

.switch .slider.round::before {
  border-radius: 50%;
}

nav ol li#burger {
  display: none;
}

#left {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: min(28%, 300px);
  height: calc(100vh - 84px);
  padding: 18px 12px 24px;
  opacity: 0.95;
  border-right: 1px solid #1d4ed8;
  background-color: #2563eb;
  box-shadow: 4px 0 18px rgb(0 0 0 / 12%);
  float: left;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-color: #93c5fd #1d4ed8;
  scrollbar-width: thin;
}

#left::-webkit-scrollbar {
  width: 8px;
}

#left::-webkit-scrollbar-thumb {
  border: 2px solid #2563eb;
  border-radius: 999px;
  background-color: #93c5fd;
}

#left::-webkit-scrollbar-thumb:hover {
  background-color: #dbeafe;
}

.czat {
  width: 94%;
  height: 60px;
  background-color: #eef4ff;
  float: left;
  overflow-y: auto;
  margin: 8px 3%;
  border-radius: 5px;
  vertical-align: middle;
  text-align: center;
}

main {
  width: calc(100% - min(28%, 300px));
  height: calc(100vh - 84px);
  float: left;
  position: relative;
  padding: 20px;
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
}

section#left div button {
  box-sizing: border-box;
  width: 100%;
  min-height: 54px;
  padding: 12px;
  color: white;
  font-weight: 600;
  line-height: 1.35;
  border-radius: 10px;
  border: 1px solid rgb(255 255 255 / 45%);
  background-color: rgb(255 255 255 / 12%);
  text-align: center;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
  margin: 10px 0;
}

section#left div button:hover {
  background-image: linear-gradient(
    110deg,
    rgb(255 255 255 / 8%),
    rgb(255 255 255 / 35%),
    rgb(255 255 255 / 8%)
  );
  background-size: 200% 100%;
  background-position: 100% 0;
  transition: background-color 0.2s ease, background-position 0.45s ease;
}

section#left div input {
  box-sizing: border-box;
  width: 100%;
  min-height: 42px;
  padding: 12px;
  color: white;
  font-weight: 500;
  line-height: 1.35;
  border-radius: 40px;
  border: 1px solid rgb(255 255 255 / 30%);
  background-color: rgb(255 255 255 / 6%);
  text-align: center;
  transition: background-color 0.2s ease, border-color 0.2s ease;
  margin: 5px 0;
}

section#left div input::placeholder {
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
}

section#left div input:hover {
  background-image: linear-gradient(
    110deg,
    rgb(255 255 255 / 8%),
    rgb(255 255 255 / 35%),
    rgb(255 255 255 / 8%)
  );
  background-size: 200% 100%;
  background-position: 100% 0;
  transition: background-color 0.2s ease, background-position 0.45s ease;
}

footer {
  background-color: #2563eb;
  clear: both;
  height: 20px;
  overflow: hidden;
  text-align: center;
  color: white;
  position: fixed;
  bottom: 0;
  width: 100%;
}

footer p {
  margin: 0;
  padding-top: 4px;
  font-size: 14px;
}

footer a {
  color: rgb(236, 218, 218);
  text-decoration: none;
  font-weight: 600;
}

.gwint:hover {
  background-color: rgb(25, 95, 112);
  text-shadow: 1px 1px 1px black;
  opacity: 0.1;
}

.gwint {
  text-decoration: none;
  opacity: 0;
}

#bg-div, #menu-div {
  display: none;
}

#menu-div a {
  display: block;
  padding: 14px 16px;
  border-radius: 10px;
  color: #17223b;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

#menu-div a:hover,
#menu-div a:focus-visible {
  color: #1d4ed8;
  background-color: #eff6ff;
}

#placeholder {
  margin: 0;
  color: #1e3a8a;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.4;
  text-align: left;
}

div.chat {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 94%;
  min-height: 72px;
  margin: 10px 3%;
  padding: 14px 18px;
  border: 1px solid rgb(255 255 255 / 80%);
  border-left: 4px solid #60a5fa;
  border-radius: 14px;
  background: linear-gradient(135deg, #fff 0%, #eff6ff 100%);
  box-shadow: 0 10px 24px rgb(15 23 42 / 18%);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

div.chat:hover {
  border-color: #dbeafe;
  border-left-color: #1d4ed8;
  box-shadow: 0 14px 28px rgb(15 23 42 / 22%);
  transform: translateY(-2px);
}

.room {
  width: 280px;
  flex-shrink: 0;
  align-self: flex-start;
  box-sizing: border-box;
  padding: 24px 20px;
  margin: 0;
  float: none;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.55);
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.15);
  color: #1e293b;
  text-align: center;
  cursor: default;
  animation: fadeIn 0.4s ease-out;
}

.room h1 {
  font-size: 1.35rem;
  font-weight: 700;
  color: #1e3a8a;
  margin-bottom: 10px;
}

.room p {
  font-size: 0.95rem;
  font-weight: 500;
  color: #475569;
}

.room #room-code {
  display: block;
  margin-top: 10px;
  padding: 10px 14px;
  border-radius: 12px;
  background-color: #eff6ff;
  border: 1px dashed #3b82f6;
  color: #1d4ed8;
  font-family: monospace;
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 2px;
  user-select: all;
}

p#room-status {
  box-sizing: border-box;
  min-height: 54px;
  padding: 12px;
  color: white;
  font-weight: 700;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  width: 100%;
  background-color: rgba(255, 255, 255, 0.15);
  text-align: center;
  margin: 10px 0 5px;
}

main section div:nth-of-type(2) {
  flex: 1;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  height: 100%;
  padding: 0;
  margin: 0;
  float: none;
  color: #1e293b;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.55);
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.15);
  overflow: hidden;
}

#p2p-status {
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: #ffffff;
  padding: 14px 20px;
  font-size: 0.95rem;
  font-weight: 600;
  text-align: center;
  flex-shrink: 0;
}

#p2p-messages {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-align: left;
}

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}
 
::-webkit-scrollbar-thumb {
  background: rgba(37, 99, 235, 0.4);
  border-radius: 999px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(37, 99, 235, 0.7);
}

main section div:nth-of-type(2) form {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background-color: rgba(255, 255, 255, 0.95);
  border-top: 1px solid #e2e8f0;
  box-sizing: border-box;
  flex-shrink: 0;
  position: static;
}

main section div:nth-of-type(2) form input {
  flex: 1;
  text-align: left;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  background-color: #f8fafc;
  color: #0f172a;
  padding: 0 18px;
  margin: 0;
  min-height: 44px;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

main section div:nth-of-type(2) form input:focus {
  border-color: #2563eb;
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.18);
}

main section div:nth-of-type(2) form button {
  border: none;
  border-radius: 999px;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: #fff;
  width: auto;
  height: auto;
  min-height: 44px;
  padding: 0 24px;
  margin: 0;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
  transition: transform 0.15s ease, filter 0.2s ease;
}

main section div:nth-of-type(2) form button:hover {
  filter: brightness(1.08);
}

main section div:nth-of-type(2) form button:active {
  transform: scale(0.96);
}

main section div:nth-of-type(2) ol li {
  align-self: flex-start;
  max-width: 78%;
  margin: 0;
  border: none;
  border-radius: 18px 18px 18px 4px;
  background-color: #e2e8f0;
  color: #0f172a;
  font-size: 0.95rem;
  line-height: 1.45;
  overflow-wrap: anywhere;
  padding: 10px 16px;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);
  animation: fadeIn 0.2s ease-out;
}

#main-placeholder {
  box-sizing: border-box;
  padding: 32px 28px;
  width: min(85%, 540px);
  color: #1e3a8a;
  font-weight: 600;
  font-size: 1.35rem;
  line-height: 1.5;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(12px);
Use code with caution.
box-shadow: 0 16px 36px rgba(15, 23, 42, 0.15);
text-align: center;
margin: 0;
transform: translate(-50%, -50%);
position: absolute;
top: 50%;
left: 50%;
}
@keyframes fadeIn {
from {
opacity: 0;
transform: translateY(-10px);
}
to {
opacity: 1;
transform: translateY(0);
}
}