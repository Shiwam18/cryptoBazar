"use client"
import React from "react";
import { ShimmerCategoryItem } from "react-shimmer-effects";


export const TrendingShimmerUi = () => {
    return (
        <div>
            <ShimmerCategoryItem
            hasImage
            imageType="circular"
            imageWidth={30}
            imageHeight={0}
            title
            />
            
        </div>
    );
}