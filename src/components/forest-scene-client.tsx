"use client";

import dynamic from "next/dynamic";

const ForestScene = dynamic(() => import("./forest-scene"), {
  ssr: false,
  loading: () => <div className="forest-scene forest-scene--loading" aria-hidden="true" />,
});

export default ForestScene;
