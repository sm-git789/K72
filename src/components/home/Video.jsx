import React from "react";

const Video = () => {
  return (
    <div className="h-full w-full">
      <video
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        src="https://download-video-ak.vimeocdn.com/v3-1/playback/26dd8dcb-94f6-4ce0-bb83-910ad4b8c12f/d8be2960?__token__=st=1798102462~exp=1798106062~acl=%2Fv3-1%2Fplayback%2F26dd8dcb-94f6-4ce0-bb83-910ad4b8c12f%2Fd8be2960%2A~hmac=085c2c61b30b82942d47cb4000d8c995accb195493e9e87816d811cd75521e68&r=dXMtY2VudHJhbDE%3D"
      ></video>
    </div>
  );
};

export default Video;
