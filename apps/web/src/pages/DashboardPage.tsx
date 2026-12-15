import { DriveCard } from '../components/DriveCard';
import { FileDistribution } from '../components/FileDistribution';
import { HealthChart } from '../components/HealthChart';
import { LaunchButton } from '../components/LaunchButton';
import { NextAutomation } from '../components/NextAutomation';
import { QuickActions } from '../components/QuickActions';
import { Recommendations } from '../components/Recommendations';
import { StatsStrip } from '../components/StatsStrip';
import { EXEMPLE } from '../data/maquette';

/** Tableau de bord : reproduction de la maquette officielle (données d'exemple). */
export function DashboardPage() {
  return (
    <>
      <h1 className="sr-only">Tableau de bord</h1>
      <DriveCard variante="pro" drive={EXEMPLE.drives.pro} position={[567, 180, 361, 236]} />
      <DriveCard variante="perso" drive={EXEMPLE.drives.perso} position={[940, 180, 368, 236]} />
      <StatsStrip />
      <Recommendations />
      <NextAutomation />
      <FileDistribution />
      <HealthChart />
      <QuickActions />
      <LaunchButton />
    </>
  );
}
