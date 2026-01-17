import { prisma, Prisma, VenueStatus } from "@repo/venue-service-db";
import { Request, Response } from "express";

export const createVenue = async (req: Request, res: Response) => {
  const data: Prisma.VenueCreateInput = req.body;

  const venue = await prisma.venue.create({ data });

  return res.status(201).json(venue);
};

export const updateVenue = async (req: Request, res: Response) => {
  const { id } = req.params;
  const data: Prisma.VenueUpdateInput = req.body;

  const updatedVenue = await prisma.venue.update({
    where: { id: Number(id) },
    data,
  });

  return res.status(200).json(updatedVenue);
};

export const deleteVenue = async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!id || id.toString().trim() === "") {
    return res.status(400).json({ message: "Venue not found" });
  }

  const deletedVenue = await prisma.venue.delete({
    where: { id: Number(id) },
  });

  return res.status(200).json(deletedVenue);
};

export const getVenues = async (req: Request, res: Response) => {
  const { sort, search, limit, status } = req.query;

  const orderBy = (() => {
    switch (sort) {
      case "asc":
        return { price: Prisma.SortOrder.asc };
      case "desc":
        return { price: Prisma.SortOrder.desc };
      case "oldest":
        return { createdAt: Prisma.SortOrder.asc };
      default:
        return { createdAt: Prisma.SortOrder.desc };
    }
  })();

  // Validate and cast status to VenueStatus enum (case-insensitive)
  const validStatus =
    status && typeof status === "string"
      ? status.toUpperCase() === "ACTIVE" || status.toUpperCase() === "INACTIVE"
        ? (status.toUpperCase() as VenueStatus)
        : undefined
      : undefined;

  const searchString =
    search && typeof search === "string" ? search : undefined;

  const venues = await prisma.venue.findMany({
    where: {
      ...(validStatus && {
        status: {
          equals: validStatus,
        },
      }),
      ...(searchString && {
        OR: [
          {
            name: {
              contains: searchString,
              mode: "insensitive",
            },
          },
          {
            address: {
              contains: searchString,
              mode: "insensitive",
            },
          },
        ],
      }),
    },
    orderBy,
    take: limit ? Number(limit) : undefined,
  });

  return res.status(200).json(venues);
};

export const getVenue = async (req: Request, res: Response) => {
  const { id } = req.params;

  const venue = await prisma.venue.findUnique({
    where: {
      id: Number(id),
    },
  });

  return res.status(200).json(venue);
};
