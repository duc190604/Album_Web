"use client";
import React, { useMemo, useState } from "react";
import {
    RotateLeftOutlined,
    RotateRightOutlined,
    ZoomInOutlined,
    ZoomOutOutlined,
    ReloadOutlined,
    SwapOutlined,
    ArrowLeftOutlined,
    ArrowRightOutlined,
    ColumnHeightOutlined,
    CloseOutlined,
} from "@ant-design/icons";
import { Photo } from "@/lib/type";

type Props = {
    images: Photo[];
    initialIndex?: number;
    onClose?: () => void;
};

export default function PreviewImages({
    images,
    initialIndex = 0,
    onClose,
}: Props) {
    const lisst = useMemo(
        () =>
            images.map((img) => ({ src: img.url, alt: img.title })),
        [images]
    );
    const list = lisst.filter((img) => img.src);

    const [index, setIndex] = useState(Math.min(Math.max(initialIndex, 0), list.length - 1));
    const [scale, setScale] = useState(1);
    const [deg, setDeg] = useState(0);
    const [flipX, setFlipX] = useState(false);
    const [flipY, setFlipY] = useState(false);

    const transform = `scaleX(${flipX ? -1 : 1}) scaleY(${flipY ? -1 : 1}) rotate(${deg}deg) scale(${scale})`;

    const zoomStep = 0.15;
    const minZoom = 0.2;
    const maxZoom = 5;

    const current = list[index];

    const reset = () => {
        setScale(1);
        setDeg(0);
        setFlipX(false);
        setFlipY(false);
    };

    return (
        <div className={`w-full absolute inset-0 bg-black/80 p-4 flex flex-col z-1000`}>
            {/* Close Button */}
            <button
                type="button"
                onClick={onClose}
                className="absolute cursor-pointer right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white hover:bg-black/70"
                title="Đóng"
            >
                <CloseOutlined />
            </button>

            {/* Viewer */}
            <div
                className="relative w-full flex-1 min-h-0 overflow-hidden flex items-center justify-center"
            >
                <img
                    src={current?.src}
                    alt={current?.alt ?? "image"}
                    className="select-none will-change-transform max-h-full max-w-full object-contain"
                    style={{ transform, transformOrigin: "center center", transition: "transform 0.2s ease" }}
                    draggable={false}
                />
                {/* Prev / Next overlay */}
                {list.length > 1 && (
                    <>
                        <NavButton
                            side="left"
                            ariaLabel="Previous Image"
                            onClick={() => {
                                reset();
                                setIndex((i) => (i - 1 + list.length) % list.length);
                            }}
                        >
                            <ArrowLeftOutlined />
                        </NavButton>

                        <NavButton
                            side="right"
                            ariaLabel="Next Image"
                            onClick={() => {
                                reset();
                                setIndex((i) => (i + 1) % list.length);
                            }}
                        >
                            <ArrowRightOutlined />
                        </NavButton>

                        <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs text-slate-200">
                            {index + 1} / {list.length}
                        </div>
                    </>
                )}
            </div>

            {/* Toolbar (centered) */}
            <div className="mt-3 flex w-full items-center justify-center">
                <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950/60 p-2">
                    <IconButton title="Flip Left/Right" onClick={() => setFlipX((v) => !v)}>
                        <SwapOutlined className="rotate-90" />
                    </IconButton>

                    <IconButton title="Flip Up/Down" onClick={() => setFlipY((v) => !v)}>
                        <ColumnHeightOutlined />
                    </IconButton>

                    <Divider />

                    <IconButton title="Rotate Left 90°" onClick={() => setDeg((d) => d - 90)}>
                        <RotateLeftOutlined />
                    </IconButton>

                    <IconButton title="Rotate Right 90°" onClick={() => setDeg((d) => d + 90)}>
                        <RotateRightOutlined />
                    </IconButton>

                    <Divider />

                    <IconButton title="Zoom In" onClick={() => setScale((s) => Math.min(maxZoom, +(s + zoomStep).toFixed(3)))}>
                        <ZoomInOutlined />
                    </IconButton>

                    <IconButton title="Zoom Out" onClick={() => setScale((s) => Math.max(minZoom, +(s - zoomStep).toFixed(3)))}>
                        <ZoomOutOutlined />
                    </IconButton>

                    <Divider />

                    <IconButton title="Reset" onClick={reset}>
                        <ReloadOutlined />
                    </IconButton>
                </div>
            </div>
        </div>
    );
}

function IconButton({ children, onClick, title }: { children: React.ReactNode; onClick: () => void; title?: string }) {
    return (
        <button
            type="button"
            onClick={onClick}
            title={title}
            className="inline-flex cursor-pointer h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 active:scale-95"
        >
            {children}
        </button>
    );
}

function Divider() {
    return <div className="mx-1 h-5 w-px bg-slate-700" />;
}

function NavButton({
    side,
    onClick,
    ariaLabel,
    children,
}: {
    side: "left" | "right";
    onClick: () => void;
    ariaLabel?: string;
    children: React.ReactNode;
}) {
    return (
        <button
            type="button"
            aria-label={ariaLabel}
            onClick={onClick}
            className={`absolute cursor-pointer top-1/2 -translate-y-1/2 ${side === "left" ? "left-2" : "right-2"
                } inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-sm hover:bg-black/60 active:scale-95`}
        >
            {children}
        </button>
    );
}
