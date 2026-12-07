import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(_request: NextApiRequest, response: NextApiResponse<{ name: string }>) {
  response.status(200).json({ name: "John Doe" });
}
