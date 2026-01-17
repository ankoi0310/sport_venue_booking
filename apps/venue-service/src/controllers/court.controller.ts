import { prisma, Prisma, SportType } from "@repo/venue-service-db";
import { Request, Response } from "express";

export const createCourt = async (req: Request, res: Response) => {
  const data: Prisma.CourtCreateInput = req.body;

  const court = await prisma.court.create({ data });

  return res.status(201).json(court);
};

export const updateCourt = async (req: Request, res: Response) => {
  const { id } = req.params;
  const data: Prisma.CourtUpdateInput = req.body;

  const updatedCourt = await prisma.court.update({
    where: { id: Number(id) },
    data,
  });

  return res.status(200).json(updatedCourt);
};

export const deleteCourt = async (req: Request, res: Response) => {
  const { id } = req.params;

  const deletedCourt = await prisma.court.delete({
    where: { id: Number(id) },
  });

  return res.status(200).json(deletedCourt);
};

export const getCourts = async (req: Request, res: Response) => {
  const { sportType } = req.query;

  // Validate and cast sportType to SportType enum (case-insensitive)
  const validSportType =
    sportType && typeof sportType === "string"
      ? (() => {
          const upperSportType = sportType.toUpperCase();
          if (upperSportType === "FOOTBALL") return SportType.FOOTBALL;
          if (upperSportType === "BADMINTON") return SportType.BADMINTON;
          if (upperSportType === "TENNIS") return SportType.TENNIS;
          return undefined;
        })()
      : undefined;

  const courts = await prisma.court.findMany({
    where: {
      ...(validSportType && {
        sportType: validSportType,
      }),
    },
  });

  return res.status(200).json(courts);
};

export const getCourt = async (req: Request, res: Response) => {
  const { id } = req.params;

  const court = await prisma.court.findUnique({
    where: { id: Number(id) },
  });

  return res.status(200).json(court);
};
