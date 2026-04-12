import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home'
import CompanySlider from './components/CompanySlider/CompanySlider'
import ProblemsSection from './components/ProblemsSection/ProblemsSection'
import Testimonials from './components/Testimonials/Testimonials'
import Solutions from './components/Solutions/Solutions'
import Usps from './components/Usps/Usps'
import Demo from './components/Demo/Demo'
import Industries from './components/Industries/Industries'
import Products from './components/Products/Products'
import Hr from './components/Hr/Hr'
import AwardsSection from './components/Awards/AwardsSection'
import HaajriFeatures from './components/Haajrifeatures/Haajrifeatures'
import BookADemo from './components/Bookademo/Bookademo'
import ReviewsSlider from './components/Reviewsslider/Reviewsslider'
import Footer from './components/Footer/Footer'
import Landing from './pages/Landing'
import { Route, Routes } from 'react-router-dom'
import LaborSuite from './pages/LaborSuite'
import FactorySuite from './pages/FactorySuite'
import ProjectSuite from './pages/ProjectSuite'
import WorkflowIntelligence from './pages/WorkflowIntelligence'
import SupervisorApp from './pages/SupervisorApp'
import FaceVerificationPage from './PlatformPages/FaceVerificationPage/FaceVerificationPage'
import GeoFencePage from './PlatformPages/GeoFencePage/GeoFencePage'
import PolicyRulesPage from './PlatformPages/PolicyRulesPage/PolicyRulesPage'
import AttendanceIntelPage from './PlatformPages/AttendanceIntelPage/AttendanceIntelPage'

import FinancialControlPage from './PlatformPages/FinancialControlPage/FinancialControlPage'
import AuditCompliancePage from './PlatformPages/AuditCompliancePage/AuditCompliancePage'
import EmployeeFinancePage from './PlatformPages/EmployeeFinancePage/EmployeeFinancePage'
import SalaryPayrollPage from './PlatformPages/SalaryPayrollPage/SalaryPayrollPage'
import AssetDevicePage from './PlatformPages/AssetDevicePage/AssetDevicePage'
import OperationalReportingPage from './PlatformPages/OperationalReportingPage/OperationalReportingPage'

import PMCPage from './IndustryPages/Construction/PMCPage/PMCPage';
import GeneralContractorsPage from './IndustryPages/Construction/GeneralContractorsPage/GeneralContractorsPage';
import ArchitectsPage from './IndustryPages/Construction/ArchitectsPage/ArchitectsPage';
import BuildersDevelopersPage from './IndustryPages/Construction/BuildersDevelopersPage/BuildersDevelopersPage';
import GovernmentTendersPage from './IndustryPages/Construction/GovernmentTendersPage/GovernmentTendersPage';

import FactoriesPage from './IndustryPages/Manufacturing/FactoriesPage/FactoriesPage';
import PlantOperationsPage from './IndustryPages/Manufacturing/PlantOperationsPage/PlantOperationsPage';
import WarehouseTeamsPage from './IndustryPages/Manufacturing/WarehouseTeamsPage/WarehouseTeamsPage';
import IndustrialContractorsPage from './IndustryPages/Manufacturing/IndustrialContractorsPage/IndustrialContractorsPage';
import CorporateHRPage from './IndustryPages/Manufacturing/CorporateHRPage/CorporateHRPage';

import StaffingCompaniesPage from './IndustryPages/ContractWorkforce/StaffingCompaniesPage/StaffingCompaniesPage';
import FacilityManagementPage from './IndustryPages/ContractWorkforce/FacilityManagementPage/FacilityManagementPage';
import SecurityAgenciesPage from './IndustryPages/ContractWorkforce/SecurityAgenciesPage/SecurityAgenciesPage';
import ManpowerContractorsPage from './IndustryPages/ContractWorkforce/ManpowerContractorsPage/ManpowerContractorsPage';

import MarbleStoneDealersPage from './IndustryPages/RetailChains/MarbleStoneDealersPage/MarbleStoneDealersPage';
import PlywoodVeneerChainsPage from './IndustryPages/RetailChains/PlywoodVeneerChainsPage/PlywoodVeneerChainsPage';
import BuildingMaterialStoresPage from './IndustryPages/RetailChains/BuildingMaterialStoresPage/BuildingMaterialStoresPage';
import ShowroomNetworksPage from './IndustryPages/RetailChains/ShowroomNetworksPage/ShowroomNetworksPage';

import AIChatbotPage from './InnovationPages/AIChatbotPage/AIChatbotPage';
import OCRRegistrationPage from './InnovationPages/OCRRegistrationPage/OCRRegistrationPage';
import AIPredictConsolePage from './InnovationPages/AIPredictConsolePage/AIPredictConsolePage';
import WorkerGradingPage from './InnovationPages/WorkerGradingPage/WorkerGradingPage';
import MaterialSystemPage from './InnovationPages/MaterialSystemPage/MaterialSystemPage';
import SmartDevicesPage from './InnovationPages/SmartDevicesPage/SmartDevicesPage';
import KaramIDPage from './InnovationPages/KaramIDPage/KaramIDPage';

import AboutHaajriPage from './CompanyPages/AboutHaajriPage/AboutHaajriPage';
import AboutVitorscapePage from './CompanyPages/AboutVitorscapePage/AboutVitorscapePage';
import CareersPage from './CompanyPages/CareersPage/CareersPage';
import ContactPage from './CompanyPages/ContactPage/ContactPage';
import PartnerProgramPage from './CompanyPages/PartnerProgramPage/PartnerProgramPage';

const App = () => {
  return (
    <>      <Navbar />
      <Routes>

        <Route path='/' element={<Landing />} />
        <Route path='/labor-suite' element={<LaborSuite />} />
        <Route path='/factory-suite' element={<FactorySuite />} />
        <Route path='/project-suite' element={<ProjectSuite />} />
        <Route path='/workflowintelligence' element={<WorkflowIntelligence />} />
        <Route path='/supervisor' element={<SupervisorApp />} />
        <Route path='/face-verification' element={<FaceVerificationPage />} />
        <Route path='/geofencing' element={<GeoFencePage />} />
        <Route path='/policy-rules' element={<PolicyRulesPage />} />
        <Route path='/attendance-intel' element={<AttendanceIntelPage />} />
        <Route path='/financial-control' element={<FinancialControlPage />} />
        <Route path='/audit-compliance' element={<AuditCompliancePage />} />
        <Route path='/employee-finance' element={<EmployeeFinancePage />} />
        <Route path='/salary-payroll' element={<SalaryPayrollPage />} />
        <Route path='/asset-device' element={<AssetDevicePage />} />
        <Route path='/operational-reporting' element={<OperationalReportingPage />} />

        {/* Industry Pages */}
        <Route path='/industry/construction/pmc' element={<PMCPage />} />
        <Route path='/industry/construction/contractors' element={<GeneralContractorsPage />} />
        <Route path='/industry/construction/architects' element={<ArchitectsPage />} />
        <Route path='/industry/construction/builders' element={<BuildersDevelopersPage />} />
        <Route path='/industry/construction/govt-tenders' element={<GovernmentTendersPage />} />

        <Route path='/industry/manufacturing/factories' element={<FactoriesPage />} />
        <Route path='/industry/manufacturing/plant-ops' element={<PlantOperationsPage />} />
        <Route path='/industry/manufacturing/warehouse' element={<WarehouseTeamsPage />} />
        <Route path='/industry/manufacturing/industrial-contractors' element={<IndustrialContractorsPage />} />
        <Route path='/industry/manufacturing/corporate-hr' element={<CorporateHRPage />} />

        <Route path='/industry/contract/staffing' element={<StaffingCompaniesPage />} />
        <Route path='/industry/contract/facility' element={<FacilityManagementPage />} />
        <Route path='/industry/contract/security' element={<SecurityAgenciesPage />} />
        <Route path='/industry/contract/manpower' element={<ManpowerContractorsPage />} />

        <Route path='/industry/retail/marble' element={<MarbleStoneDealersPage />} />
        <Route path='/industry/retail/plywood' element={<PlywoodVeneerChainsPage />} />
        <Route path='/industry/retail/building-materials' element={<BuildingMaterialStoresPage />} />
        <Route path='/industry/retail/showrooms' element={<ShowroomNetworksPage />} />

        {/* Innovation Pages */}
        <Route path='/innovation/ai-chatbot' element={<AIChatbotPage />} />
        <Route path='/innovation/ocr-registration' element={<OCRRegistrationPage />} />
        <Route path='/innovation/predict-console' element={<AIPredictConsolePage />} />
        <Route path='/innovation/grading-system' element={<WorkerGradingPage />} />
        <Route path='/innovation/material-system' element={<MaterialSystemPage />} />
        <Route path='/innovation/smart-devices' element={<SmartDevicesPage />} />
        <Route path='/innovation/karam-id' element={<KaramIDPage />} />

        {/* Company Pages */}
        <Route path='/company/about-haajri' element={<AboutHaajriPage />} />
        <Route path='/company/about-vitorscape' element={<AboutVitorscapePage />} />
        <Route path='/company/careers' element={<CareersPage />} />
        <Route path='/company/contact' element={<ContactPage />} />
        <Route path='/company/partner-program' element={<PartnerProgramPage />} />
      </Routes>
      <Footer />
    </>
    // <>
    // <Navbar />
    // <div>
    //   <Home />
    //   <Hr />
    //   <Products />
    //   <AwardsSection />
    //   <HaajriFeatures />
    //   <BookADemo />
    //   <ReviewsSlider />
    //   <Footer />
    //   {/* <ProblemsSection />
    //   <Testimonials />
    //   <Solutions />
    //   <Usps />
    //   <Demo />
    //   <Industries /> */}
    // </div>
    // </>
  )
}

export default App