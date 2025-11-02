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

namespace NfoCleaner;

using System.Text;
using Helpers;

/// <summary>
/// Ein Kommandozeilen-Tool, um NFO-Dateien zu bereinigen und als UTF-8-Textdatei zu speichern.
/// Steuerzeichen werden entfernt, und Sonderzeichen außerhalb des ASCII-Bereichs werden ersetzt.
/// </summary>
/// <remarks>
/// Aufruf: <c>nfocleaner "eingabedatei" ["ausgabedatei"]</c>
/// Beispiel: <c>nfocleaner "/pfad/zu/datei.nfo"</c>
/// </remarks>
internal static class NfoCleaner
{
    private const string CallHint = "\n\nFehler: Falsche Anzahl an Argumenten.\nAufruf: nfocleaner \"eingabedatei\" [\"ausgabedatei\"]\n\n";
    private const string FileNotFound = "\nDie angegebene Eingabedatei wurde nicht gefunden.\n";
    private const string Success = "\nDie Datei wurde erfolgreich bereinigt: ";
    private const string Error = "\nEs ist ein Fehler beim Bereinigen der Datei aufgetreten.\n";

    private static void Main(string[] args)
    {
        if (args.Length is < 1 or > 2)
        {
            Console.WriteLine(CallHint);
            return;
        }

        var inputPath = args[0];
        if (string.IsNullOrWhiteSpace(inputPath))
        {
            Console.WriteLine(CallHint);
            return;
        }

        var outputPath = args.Length == 2 ? args[1] : Path.ChangeExtension(inputPath, ".txt");

        if (!File.Exists(inputPath))
        {
            Console.WriteLine(FileNotFound);
            return;
        }

        try
        {
            Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);
            var sourceEncoding = Encoding.GetEncoding(437);
            var rawContent = File.ReadAllText(inputPath, sourceEncoding);
            var cleanedContent = CleanContent(rawContent);

            if (!string.Equals(outputPath, inputPath, StringComparison.OrdinalIgnoreCase) && File.Exists(outputPath))
            {
                if (!Helper.DeleteFile(outputPath))
                {
                    Console.WriteLine(Error + "Die Ausgabedatei konnte nicht überschrieben werden.");
                    return;
                }
            }

            File.WriteAllText(outputPath, cleanedContent, Encoding.UTF8);
            Console.WriteLine(Success + outputPath + "\n");
        }
        catch (Exception e)
        {
            Console.WriteLine(Error + e.Message);
        }
    }

    private static string CleanContent(string content)
    {
        if (string.IsNullOrEmpty(content))
        {
            return string.Empty;
        }

        var builder = new StringBuilder(content.Length);
        foreach (var ch in content)
        {
            if (ch == '\r')
            {
                continue;
            }

            if (ch == '\n' || ch == '\t')
            {
                builder.Append(ch);
                continue;
            }

            if (char.IsControl(ch))
            {
                continue;
            }

            if (ch < 0x20 || ch > 0x7E)
            {
                builder.Append('?');
            }
            else
            {
                builder.Append(ch);
            }
        }

        return builder.ToString();
    }
}
