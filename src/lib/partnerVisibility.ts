const excludedPartnerNames = ["farmily", "nanade", "nanaade"];

export function shouldDisplayPartnerLogo(name: string): boolean {
  const normalizedName = name.toLowerCase().replace(/[^a-z]/g, "");
  return !excludedPartnerNames.some((excludedName) =>
    normalizedName.includes(excludedName),
  );
}
