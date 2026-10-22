export function calculerProportionArome(
    niveauArome: number,
    intensiteArome: number,
): number {
    switch (intensiteArome) {
        case 5:
            return 0.05 * appliquerIntensiteArome(niveauArome);
        case 10:
            return 0.1 * appliquerIntensiteArome(niveauArome);
        case 15:
            return 0.15 * appliquerIntensiteArome(niveauArome);
        default:
            throw new Error("Cette intensité d'arôme n'est pas disponible.");
    }
}

function appliquerIntensiteArome(intensiteArome: number): number {
    switch (intensiteArome) {
        case 1:
            return 0.7;
        case 2:
            return 0.85;
        case 3:
            return 1;
        case 4:
            return 1.15;
        case 5:
            return 1.3;
        default:
            throw new Error(
                "Le niveau d'arôme doit être compris entre 1 et 5.",
            );
    }
}

export function calculerVolumeBooster(
    volumeFinalMl: number,
    tauxNicotineMgMl: number,
): number {
    return (volumeFinalMl * tauxNicotineMgMl) / 20;
}
