import { company } from "@/data/company";

const CompanyLine = () => {
  if (!company.legalName) return null;
  return (
    <p className="text-xs text-muted-foreground font-body">
      {[
        company.legalName,
        company.registrationNumber &&
          `Registration no. ${company.registrationNumber}`,
        company.address,
      ]
        .filter(Boolean)
        .join(" · ")}
    </p>
  );
};

export default CompanyLine;
