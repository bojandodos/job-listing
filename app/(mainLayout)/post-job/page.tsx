import CreateJobForm from "@/components/forms/CreateJobForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ArcJetLogo from "@/public/next.svg";
import Inmgest from "@/public/pdf.png";
import Image from "next/image";

const companies = [
  { id: 0, name: "ArcJet", logo: ArcJetLogo },
  { id: 1, name: "ArcJet", logo: Inmgest },
  { id: 2, name: "ArcJet", logo: ArcJetLogo },
  { id: 3, name: "ArcJet", logo: Inmgest },
  { id: 4, name: "ArcJet", logo: ArcJetLogo },
  { id: 5, name: "ArcJet", logo: Inmgest },
];

export default function PostJobPage() {
  return (
    <div className="grid lg:grid-cols-3 gap-4 mt-5">
      <CreateJobForm></CreateJobForm>
      <div className="col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              Trusted by industry leaders
            </CardTitle>
            <CardDescription>
              Join thousands of companies hiring top talent
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Company logos */}

            <div className="grid grid-cols-3 gap-4">
              {companies.map((company) => (
                <div key={company.id} className="flex items-center">
                  <Image
                    src={company.logo}
                    alt={company.name}
                    width={80}
                    height={80}
                    className="rounded-lg"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
