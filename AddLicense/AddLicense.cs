// This file is part of Gentoo-Tools.
//
// Gentoo-Tools is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Gentoo-Tools is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Gentoo-Tools. If not, see <https://www.gnu.org/licenses/>.

namespace addlicense;

using Helpers;

/// <summary>
/// Ein Kommandozeilen-Tool, um eine Lizenz für ein bestimmtes Paket in der `package.license`-Datei in Gentoo zu akzeptieren.
/// Das Tool stellt sicher, dass keine doppelten Einträge erstellt werden.
/// </summary>
/// <remarks>
/// Aufruf: `addlicense "package" "license"`
/// Beispiel: `addlicense "sys-kernel/linux-firmware" "linux-fw-redistributable no-source-code"`
/// </remarks>
internal static class AddLicense
{
    /// <summary>
    /// Der vollständige Pfad zur `package.license`-Datei.
    /// </summary>
    private const string LicenseFile = @"/etc/portage/package.license";

    /// <summary>
    /// Hinweistext für die korrekte Verwendung des Befehls.
    /// </summary>
    private const string CallHint = "\n\nFehler: Falsche Anzahl an Argumenten.\nAufruf: addlicense \"Package\" \"License\"\n\n";

    /// <summary>
    /// Erfolgsmeldung nach dem Hinzufügen des Eintrags.
    /// </summary>
    private const string Success = "\nDer Eintrag wurde erfolgreich hinzugefügt.\n";

    /// <summary>
    /// Allgemeine Fehlermeldung, wenn ein Vorgang fehlschlägt.
    /// </summary>
    private const string Error = "\nEs ist ein Fehler beim Hinzufügen der Lizenz aufgetreten.\n";

    /// <summary>
    /// Meldung, wenn der Eintrag bereits in der Datei existiert.
    /// </summary>
    private const string AlreadyExists = "\nDer Eintrag existiert bereits.\n";

    /// <summary>
    /// Die Main-Methode des Programms. Verarbeitet die Kommandozeilenargumente und führt die Hauptlogik aus.
    /// </summary>
    /// <param name="args">Die von der Kommandozeile übergebenen Argumente: package, license.</param>
    private static void Main(string[] args)
    {
        if (args.Length != 2)
        {
            Console.WriteLine(CallHint);
            return;
        }

        var package = args[0];
        var license = args[1];
        var entry = $"{package} {license}";

        try
        {
            if (Helper.ExistsEntry(LicenseFile, entry))
            {
                Console.WriteLine(AlreadyExists);
                return;
            }

            if (Helper.AppendToFile(LicenseFile, entry))
            {
                Console.WriteLine(Success);
            }
            else
            {
                Console.WriteLine(Error);
            }
        }
        catch (Exception e)
        {
            Console.WriteLine(Error + e.Message);
        }
    }
}