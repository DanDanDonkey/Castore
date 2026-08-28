export type AlumniYear = {
  year: string;
  people: { name: string; role?: string; linkedin?: string }[];
};

/**
 * Alumni by year. LinkedIn URLs are omitted until they are checked
 * against the real profiles (the Wix site reused one URL for several people).
 */
export const alumni: AlumniYear[] = [];
