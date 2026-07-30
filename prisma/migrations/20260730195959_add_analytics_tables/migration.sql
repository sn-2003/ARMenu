/*
  Warnings:

  - You are about to drop the `analytics` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "analytics" DROP CONSTRAINT "analytics_restaurantId_fkey";

-- DropTable
DROP TABLE "analytics";

-- CreateTable
CREATE TABLE "menu_views" (
    "id" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "viewDuration" INTEGER NOT NULL,
    "deviceType" TEXT,
    "referrer" TEXT,
    "viewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "menu_views_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dish_views" (
    "id" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "dishId" INTEGER NOT NULL,
    "dishName" TEXT NOT NULL,
    "categoryId" INTEGER,
    "categoryName" TEXT,
    "sessionId" TEXT NOT NULL,
    "viewDuration" INTEGER NOT NULL,
    "addedToCart" BOOLEAN NOT NULL DEFAULT false,
    "viewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "dish_views_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "category_views" (
    "id" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "categoryId" INTEGER NOT NULL,
    "categoryName" TEXT NOT NULL,
    "viewCount" INTEGER NOT NULL DEFAULT 1,
    "viewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "category_views_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "menu_views_restaurantId_viewedAt_idx" ON "menu_views"("restaurantId", "viewedAt");

-- CreateIndex
CREATE INDEX "dish_views_restaurantId_dishId_idx" ON "dish_views"("restaurantId", "dishId");

-- CreateIndex
CREATE INDEX "dish_views_restaurantId_viewedAt_idx" ON "dish_views"("restaurantId", "viewedAt");

-- CreateIndex
CREATE INDEX "category_views_restaurantId_viewedAt_idx" ON "category_views"("restaurantId", "viewedAt");

-- CreateIndex
CREATE UNIQUE INDEX "category_views_restaurantId_categoryId_viewedAt_key" ON "category_views"("restaurantId", "categoryId", "viewedAt");

-- AddForeignKey
ALTER TABLE "menu_views" ADD CONSTRAINT "menu_views_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "restaurants"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dish_views" ADD CONSTRAINT "dish_views_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "restaurants"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "category_views" ADD CONSTRAINT "category_views_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "restaurants"("id") ON DELETE CASCADE ON UPDATE CASCADE;
