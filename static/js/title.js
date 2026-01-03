const title =
  "☆ﾟ.*･｡ﾟm o o n s h 0 t ☁⋅.˳˳.⋅ॱ˙˙ॱ⋅.˳˳.⋅ॱ˙˙ॱᐧ.˳˳.⋅";
const speed = 400;
const delay = 1000;
const space = " ";
let text = "";
let pos = 0;
let i = 0;
let hasScrolled = false;

const typeAndScroll = () => {
  if (i < title.length) {
    text += title.charAt(i);
    document.title = text;
    i++;
    setTimeout(typeAndScroll, speed);
  } else {
    setTimeout(scrollTitle, delay);
  }
};

const scrollTitle = () => {
  if (!hasScrolled) {
    document.title =
      title.substring(pos, title.length) + space + title.substring(0, pos);
    pos++;
    if (pos > title.length) {
      pos = 0;
      hasScrolled = true;
    }
    setTimeout(scrollTitle, speed);
  } else {
    setTimeout(backspaceTitle, delay);
  }
};

const backspaceTitle = () => {
  if (text.length > 1) {
    text = text.slice(0, -1);
    document.title = text;
    setTimeout(backspaceTitle, speed);
  } else {
    resetForTyping();
    setTimeout(typeAndScroll, delay);
  }
};

const resetForTyping = () => {
  i = 1;
  hasScrolled = false;
};

const isSafari = () => {
  const userAgent = navigator.userAgent.toLowerCase();
  return userAgent.includes("safari") && !userAgent.includes("chrome");
};

if (!isSafari()) typeAndScroll();