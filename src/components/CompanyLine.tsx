import { company } from "@/data/company";

const CompanyLine = () => (
  <p className="text-xs text-muted-foreground font-body">
    {company.legalName} · {company.address}
  </p>
);

export default CompanyLine;
