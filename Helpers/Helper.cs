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

using System.Resources;
using System.Security;

namespace Helpers;

/// <summary>
/// Eine statische Hilfsklasse, die allgemeine Dateioperationen und andere Dienstprogramme
/// für die Gentoo-Tools-Anwendungen bereitstellt.
/// </summary>
public static class Helper
{
    private static ResourceManager resourceManager = new ResourceManager("Helpers.Resources", typeof(Helper).Assembly);

    /// <summary>
    /// Benennt eine Datei um, sofern sie existiert.
    /// </summary>
    /// <param name="oldFileName">Der vollständige Pfad zur umzubenennenden Datei.</param>
    /// <param name="newFileName">Der neue, vollständige Pfad der Datei.</param>
    public static void RenameFile(string oldFileName, string newFileName)
    {
        if (File.Exists(oldFileName))
        {
            File.Move(oldFileName, newFileName);
        }
    }

    /// <summary>
    /// Ändert die Dateiendung einer angegebenen Datei.
    /// </summary>
    /// <param name="aFileName">Der vollständige Pfad zur Datei, deren Endung geändert werden soll.</param>
    /// <param name="newExtension">Die neue Dateiendung (z.B. ".txt").</param>
    public static void ChangeFileExt(string aFileName, string newExtension)
    {
        if (File.Exists(aFileName))
        {
            var newFileName = Path.ChangeExtension(aFileName, newExtension);
            // Verhindert eine Verschiebung, wenn der Name bereits korrekt ist
            if (aFileName.Equals(newFileName, StringComparison.OrdinalIgnoreCase))
            {
                return;
            }
            try
            {
                File.Move(aFileName, newFileName);
            }
            catch (Exception e)
            {
                Console.WriteLine("Error while renaming file: " + e.Message);
            }
        }
    }

    /// <summary>
    /// Löscht eine Datei, falls sie existiert. Fängt IO- und Sicherheits-Ausnahmen ab.
    /// </summary>
    /// <param name="aFileName">Der vollständige Pfad zur zu löschenden Datei.</param>
    /// <returns>Gibt <c>true</c> zurück, wenn die Datei erfolgreich gelöscht wurde, andernfalls <c>false</c>.</returns>
    public static bool DeleteFile(string aFileName)
    {
        var result = false;
        if (File.Exists(aFileName))
        {
            try
            {
                File.Delete(aFileName);
                result = true;
            }
            catch (Exception e) when (e is IOException || e is SecurityException)
            {
                Console.WriteLine("Failed to delete the file: " + aFileName);
                Console.WriteLine(e.Message);
                result = false;
            }
        }
        return result;
    }

    /// <summary>
    /// Erstellt eine Sicherungskopie einer Zieldatei und fügt einen neuen Wert hinzu.
    /// </summary>
    /// <param name="targetFile">Die Zieldatei, zu der der Wert hinzugefügt werden soll.</param>
    /// <param name="backupFile">Der Dateiname für die Sicherungskopie.</param>
    /// <param name="value">Der String-Wert, der an die Zieldatei angehängt werden soll.</param>
    /// <returns>Gibt <c>true</c> zurück, wenn sowohl die Sicherung als auch das Anhängen erfolgreich waren, andernfalls <c>false</c>.</returns>
    public static bool BackupAndAppend(string targetFile, string backupFile, string value)
    {
        if (string.IsNullOrEmpty(targetFile) || string.IsNullOrEmpty(backupFile) || string.IsNullOrEmpty(value))
        {
            return false;
        }

        if (!File.Exists(targetFile))
        {
            return false;
        }

        var result = false;
        try
        {
            File.Copy(targetFile, backupFile, true);
            result = AppendToFile(targetFile, value);
        }
        catch (Exception e)
        {
            Console.WriteLine(e);
            result = false;
        }
        return result;
    }

    /// <summary>
    /// Hängt eine Textzeile an eine Datei an. Wenn die Datei nicht existiert, wird sie erstellt.
    /// </summary>
    /// <param name="aFileName">Der vollständige Pfad zur Zieldatei.</param>
    /// <param name="toAppend">Der String, der als neue Zeile angehängt werden soll.</param>
    /// <returns>Gibt <c>true</c> zurück, wenn das Anhängen erfolgreich war, andernfalls <c>false</c>.</returns>
    public static bool AppendToFile(string aFileName, string toAppend)
    {
        var result = true;
        try
        {
            using (var sw = File.AppendText(aFileName))
            {
                sw.WriteLine(toAppend);
            }
        }
        catch (Exception e)
        {
            Console.WriteLine(e);
            result = false;
        }
        return result;
    }

    /// <summary>
    /// Prüft, ob ein bestimmter Eintrag bereits exakt in einer Textdatei vorhanden ist (ohne Berücksichtigung der Groß-/Kleinschreibung).
    /// </summary>
    /// <param name="aFileName">Der vollständige Pfad zur zu prüfenden Datei.</param>
    /// <param name="aEntry">Der Eintrag, nach dem gesucht werden soll.</param>
    /// <returns>Gibt <c>true</c> zurück, wenn der Eintrag gefunden wird, andernfalls <c>false</c>.</returns>
    public static bool ExistsEntry(string aFileName, string aEntry)
    {
        if (string.IsNullOrEmpty(aFileName) || string.IsNullOrEmpty(aEntry) || !File.Exists(aFileName))
        {
            return false;
        }

        return File.ReadLines(aFileName).Any(line => line.Equals(aEntry, StringComparison.OrdinalIgnoreCase));
    }
}