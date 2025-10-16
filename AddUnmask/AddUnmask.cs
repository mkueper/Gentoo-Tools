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

namespace AddUnmask;

using Helpers;

/// <summary>
/// A command-line tool to add an entry to a `package.unmask` file in Gentoo.
/// The tool ensures that no duplicate entries are created.
/// </summary>
/// <remarks>
/// Usage: `addunmask "package" "filename"`
/// Example: `addunmask ">=dev-lang/rust-1.79" "rust"`
/// </remarks>
internal static class AddUnmask
{
    /// <summary>
    /// The base path to the `package.unmask` directory.
    /// </summary>
    private const string UnmaskPath = @"/etc/portage/package.unmask/";

    /// <summary>
    /// Hint text for the correct usage of the command.
    /// </summary>
    private const string CallHint = "Error: Incorrect number of arguments. Usage: addunmask 'package' 'filename'";

    /// <summary>
    /// Success message after adding the entry.
    /// </summary>
    private const string Success = "The entry was added successfully.";

    /// <summary>
    /// General error message when an operation fails.
    /// </summary>
    private const string Error = "An error occurred while adding the unmask.";

    /// <summary>
    /// Message when the entry already exists in the file.
    /// </summary>
    private const string AlreadyExists = "The entry already exists.";

    /// <summary>
    /// The main method of the program. Processes the command-line arguments and executes the main logic.
    /// </summary>
    /// <param name="args">The arguments passed from the command line: package, filename.</param>
    private static void Main(string[] args)
    {
        if (args.Length != 2)
        {
            Console.WriteLine(CallHint);
            return;
        }

        var package = args[0];
        var fileName = args[1];
        var fullPath = Path.Combine(UnmaskPath, fileName);
        var entry = $"{package}";

        try
        {
            if (Helper.ExistsEntry(fullPath, entry))
            {
                Console.WriteLine(AlreadyExists);
                return;
            }

            if (Helper.AppendToFile(fullPath, entry))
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
